import {
  requestedFields,
  RequestedFieldsData,
} from "@exiry/utils/graphql.utils";
import {
  handleAttributes,
  handleOffsetPagination,
  handleOrder,
  handleSearchInput,
} from "@exiry/utils/sql.utils";
import Sequelize from "sequelize";
import { Scope, ScopeGroup, UsersRole, UsersRoleScope } from "./models";

import { UserRoleAttributes, UserRoleInstance } from "./models/UsersRole.model";

import type { Nodes } from "@exiry/core/@types/graphql";
import { db } from "@exiry/core/models";
import type { GraphQLResolveInfo } from "graphql";
import type { WhereOptions } from "sequelize";
import { User } from "../users/models";
import type {
  HasAccessOptions,
  MutationToggleScopeWithRoleIdArgs,
  QueryRolesArgs,
  RoleInput,
} from "./schema.types";

const { Op } = Sequelize;

type UserRoleKey = keyof UserRoleAttributes;

interface RoleDataArgs extends QueryRolesArgs {
  attributes?: RequestedFieldsData;
}

export async function getRoles(
  options: RoleDataArgs
): Promise<Nodes<UserRoleInstance>> {
  const { search, pagination, orderBy, filters } = options;

  const whereFilters: WhereOptions<UserRoleInstance> = {};
  if (filters) {
    for (const [key, value] of Object.entries(filters)) {
      whereFilters[key as UserRoleKey] = value;
    }
  }

  // Handlers
  const order = handleOrder(orderBy);
  const { limit, offset } = handleOffsetPagination(pagination);
  const attributes = handleAttributes(options.attributes, UsersRole, ["id"]);
  const sAttributes = ["name"];
  const whereSearch = handleSearchInput(search, sAttributes);

  const data = await UsersRole.findAndCountAll({
    where: { [Op.and]: [whereSearch, whereFilters] },
    order,
    limit,
    offset,
    attributes,
  });

  return {
    totalCount: data.count,
    nodes: data.rows || null,
  };
}

export async function _returnRole(id: number, info: GraphQLResolveInfo) {
  const attributes = requestedFields(info);
  const roles = await getRoles({
    filters: { id: [id] },
    attributes,
  });

  return roles?.nodes ? roles.nodes[0] : null;
}

interface ScopesDataArgs {
  roleId: string;
  attributes?: RequestedFieldsData;
}

export async function getScopes(options: ScopesDataArgs) {
  const { roleId } = options;

  // Handlers
  const attributes = handleAttributes(
    options.attributes?.children?.scopes,
    Scope
  );
  const accessAttrs = handleAttributes(options.attributes, ScopeGroup);

  const data = await ScopeGroup.findAll({
    include: [
      {
        model: Scope,
        as: "scopes",
        attributes,
        include: [
          {
            model: UsersRoleScope,
            attributes: ["roleId"],
            as: "usersRoles",
            where: { roleId },
            required: false,
          },
        ],
      },
    ],
    attributes: accessAttrs,
  });

  return data;
}

interface ScopeDataArgs {
  roleId: string;
  scopeId: string;
  attributes?: RequestedFieldsData;
}

export async function getScopeByRolId(options: ScopeDataArgs) {
  const { roleId, scopeId } = options;

  // Handlers
  const attributes = handleAttributes(options.attributes, Scope);
  const data = await Scope.findOne({
    where: { id: scopeId },
    include: [
      {
        model: UsersRoleScope,
        attributes: ["roleId"],
        as: "usersRoles",
        where: { roleId },
        required: false,
      },
    ],
    attributes,
  });

  return data;
}

export async function updatePrivilege(args: MutationToggleScopeWithRoleIdArgs) {
  const roleId = parseInt(args.roleId),
    scopeId = parseInt(args.scopeId);

  const relation = await UsersRoleScope.findOne({
    attributes: ["id"],
    where: { roleId, scopeId },
  });

  if (relation) await relation.destroy();
  else await UsersRoleScope.create({ roleId, scopeId });
}

export async function createRole(name: string) {
  if (!name) {
    throw new Error(`createRole: name is required.`);
  }
  let roleName = name.trim();
  roleName = roleName.charAt(0).toUpperCase() + roleName.slice(1);

  return UsersRole.create({ name: roleName });
}

export async function updateRole(data: RoleInput) {
  if (!data.id) {
    throw new Error(`updateRole: data.id is required.`);
  }
  if (!data.name) {
    throw new Error(`updateRole: data.name can not be null or undefined.`);
  }
  let roleName = data.name.trim();
  roleName = roleName.charAt(0).toUpperCase() + roleName.slice(1);

  return UsersRole.update({ name: roleName }, { where: { id: data.id } });
}

export async function deleteRole(id: number) {
  if (!id) {
    throw new Error(`deleteRole: id is required.`);
  }
  return UsersRole.destroy({ where: { id } });
}

export async function hasAccess(options: HasAccessOptions) {
  const { roleId, scopes, slug } = options;
  const all = !!options.all;

  if (!roleId || scopes?.length === 0 || !slug) return [];

  const groupe = await ScopeGroup.findOne({
    where: { slug },
    include: [
      {
        model: Scope,
        as: "scopes",
        where: { slug: scopes },
        include: [
          {
            model: UsersRoleScope,
            attributes: ["roleId"],
            as: "usersRoles",
            where: { roleId },
            required: true,
          },
        ],
      },
    ],
  });

  const allowedScopes: string[] = [];
  for (const scope of groupe?.scopes || []) {
    allowedScopes.push(scope.slug);
  }

  const sLength = allowedScopes.length;
  const isAllowed = (!all && sLength > 0) || (all && sLength === scopes.length);

  if (isAllowed) return allowedScopes;

  return [];
}

export async function activeAllPrivilege(roleId: string) {
  if (!roleId) {
    throw new Error(`activeAllPrivilege: roleId is required.`);
  }
  const transaction = await db.transaction();
  try {
    const allScopes = await Scope.findAll({ attributes: ["id"], transaction });
    await UsersRoleScope.destroy({ where: { roleId }, transaction });
    await UsersRoleScope.bulkCreate(
      allScopes.map((scope) => ({
        roleId: parseInt(roleId),
        scopeId: scope.id,
      })),
      { transaction }
    );
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

export async function disabledAllPrivilege(roleId: string) {
  if (!roleId) {
    throw new Error(`disabledAllPrivilege: roleId is required.`);
  }
  return UsersRoleScope.destroy({ where: { roleId } });
}

export async function roleCanBeDeleted(id: string) {
  if (!id) {
    throw new Error(`roleCanBeDeleted: id is required.`);
  }
  const user = await User.findOne({ where: { roleId: id } });
  if (user) {
    return false;
  }
  return true;
}

export async function getAllScopeGroupsGranted() {
  const scopeGroupList = await ScopeGroup.findAll({
    include: [
      {
        model: Scope,
        as: "scopes",
        attributes: ["id", "nameEn", "slug", "nameFr"],
      },
    ],
    attributes: ["id", "name", "slug"],
  });

  return scopeGroupList;
}
