import type { Context } from "@exiry/core/@types/context";
import { requestedFields } from "@exiry/utils/graphql.utils";
import { createActivityLog } from "@main/plugins/activity-logs/helpers";
import { ApolloError } from "apollo-server-express";
import { GraphQLResolveInfo } from "graphql";
import * as helpers from "./helpers";

import { ContextWithUser } from "@exiry/core/directives/isAuthenticated";
import { getOption } from "@exiry/core/utils/options.utils";
import { User } from "../users/models";
import type {
  MutationCreateRoleArgs,
  MutationDeleteRoleArgs,
  MutationDenyAllScopesToRoleIdArgs,
  MutationGrantAllScopesToRoleIdArgs,
  MutationToggleScopeWithRoleIdArgs,
  MutationUpdateRoleArgs,
  QueryRolesArgs,
  QueryScopesArgs,
  Role,
  Scope,
} from "./schema.types";

const resolvers = {
  Role: {
    // async scopesGroups(
    //   role: Role,
    //   args: RolePrivilegesArgs,
    //   _ctx: Context,
    //   info: GraphQLResolveInfo
    // ) {
    //   const attributes = requestedFields(info);
    //   return await helpers.getScopes({
    //     roleId: parseInt(role.id),
    //     ...args,
    //     attributes,
    //   });
    // },
    async isDisabled({ id }: Role) {
      const defaultRoleId = await getOption("customer_contact_default_role");
      if (defaultRoleId == id) {
        return true;
      } else return false;
    },
    async canBeDeleted({ id }: Role) {
      return helpers.roleCanBeDeleted(id);
    },
  },
  Scope: {
    granted: (parent: Scope) => {
      console.log({ id: parent.id, parent });
      if (Array.isArray(parent.usersRoles) && parent.usersRoles.length === 0) {
        return false;
      } else {
        return true;
      }
    },
  },
  Query: {
    async roles(
      _: any,
      args: QueryRolesArgs,
      _ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      return await helpers.getRoles({ ...args, attributes });
    },
    async scopes(
      _: any,
      args: QueryScopesArgs,
      _ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      return helpers.getScopes({ roleId: args.roleId, attributes });
    },
  },
  Mutation: {
    async toggleScopeWithRoleId(
      _: any,
      args: MutationToggleScopeWithRoleIdArgs,
      { user }: ContextWithUser,
      info: GraphQLResolveInfo
    ) {
      try {
        await helpers.updatePrivilege(args);
        createActivityLog(
          `Privilege updated (RoleId: ${args.roleId}, scopeId: ${args.scopeId} )`,
          user.id
        );
        // Return the scope*
        const attributes = requestedFields(info);
        return helpers.getScopeByRolId({
          roleId: args.roleId,
          scopeId: args.scopeId,
          attributes,
        });
      } catch (error) {
        catchError(error);
        const errorMsg = "Error updating the requested privilege.";
        throw new ApolloError(errorMsg, "ERROR_UPDATING_PRIVILEGE");
      }
    },
    async grantAllScopesToRoleId(
      _: any,
      args: MutationGrantAllScopesToRoleIdArgs,
      { user }: ContextWithUser
    ) {
      try {
        await helpers.activeAllPrivilege(args.roleId);
        createActivityLog(
          `All scopes are activated on roleId #${args.roleId}`,
          user.id
        );
      } catch (error) {
        catchError(error);
        const errorMsg = "Error activating all privileges.";
        throw new ApolloError(errorMsg, "ERROR_UPDATING_PRIVILEGE");
      }
    },
    async denyAllScopesToRoleId(
      _: any,
      args: MutationDenyAllScopesToRoleIdArgs,
      { user }: Context
    ) {
      try {
        await helpers.disabledAllPrivilege(args.roleId);
      } catch (error) {
        catchError(error);
        const errorMsg = "Error activating all privileges.";
        throw new ApolloError(errorMsg, "ERROR_UPDATING_PRIVILEGE");
      }

      createActivityLog(
        ` all Privilege were disabled (RoleId: ${args.roleId} )`,
        user!.id
      );

      return null;
    },

    async createRole(
      _: any,
      { name }: MutationCreateRoleArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ) {
      let roleId: number;
      try {
        const role = await helpers.createRole(name);
        roleId = role.id;
      } catch (error) {
        catchError(error);
        const errorMsg = "Error creating the requested role.";
        throw new ApolloError(errorMsg, "ERROR_PROCESSING_ROLE");
      }

      createActivityLog(
        `A new role is created (role: #${roleId} ${name})`,
        user!.id
      );

      return helpers._returnRole(roleId, info);
    },

    async updateRole(
      _: any,
      { data }: MutationUpdateRoleArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ) {
      try {
        await helpers.updateRole(data);
      } catch (error) {
        catchError(error);
        const errorMsg = "Error updating the requested role.";
        throw new ApolloError(errorMsg, "ERROR_PROCESSING_ROLE");
      }

      createActivityLog(`The role (# ${data.id}) name is updated`, user!.id);

      return helpers._returnRole(parseInt(data.id), info);
    },

    async deleteRole(
      _: any,
      { id }: MutationDeleteRoleArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ) {
      const roleId = parseInt(id);
      try {
        await helpers.deleteRole(roleId);
      } catch (error) {
        catchError(error);
        const errorMsg = "Error deleting the requested role.";
        throw new ApolloError(errorMsg, "ERROR_PROCESSING_ROLE");
      }

      createActivityLog(`The role (# ${roleId}) is deleted`, user!.id);

      return helpers._returnRole(roleId, info);
    },
    async syncScopes() {
      const user = await User.findOne({
        attributes: [
          "id",
          "isActive",
          "email",
          "firstName",
          "lastName",
          "roleId",
        ],
        where: { id: "1" },
      });
      console.log(user?.dataValues.roleId);
      return await helpers.hasAccess({
        scope: ["viewOwn", "edit", "create", "view"],
        group: "permissions",
        roleId: 1,
      });
    },
  },
};

export default resolvers;
