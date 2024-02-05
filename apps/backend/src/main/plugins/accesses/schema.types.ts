import { Maybe, Node, Nodes, Scalars } from "@exiry/core/@types/graphql";
import { PaginationOffset, Sort } from "@exiry/core/@types/pagination.gql";

export type User = {
  __typename?: "User";
  role?: Maybe<Role>;
};

export type Role = Node & {
  __typename?: "Role";
  id: Scalars["ID"];
  name: Scalars["String"];
  isDisabled?: Maybe<Scalars["Boolean"]>;
  canBeDeleted?: Maybe<Scalars["Boolean"]>;
  scopes: Array<ScopeGroup>;
};

export type Scope = {
  __typename?: "Scope";
  id: Scalars["ID"];
  slug: Scalars["String"];
  nameFr?: Maybe<Scalars["String"]>;
  nameEn?: Maybe<Scalars["String"]>;
  group: ScopeGroup;
  usersRoles: Role[];
};

export type ScopeGroup = {
  __typename?: "ScopeGroup";
  id: Scalars["ID"];
  name: Scalars["String"];
  slug: Scalars["String"];
  scopes: Array<Scope>;
};

export type RoleInput = {
  id: Scalars["ID"];
  name?: Maybe<Scalars["String"]>;
};

export type RolesFilters = {
  id?: Maybe<Array<Scalars["Int"]>>;
};

export type RolesOrderBy = {
  id?: Maybe<Sort>;
  name?: Maybe<Sort>;
  createdAt?: Maybe<Sort>;
  updatedAt?: Maybe<Sort>;
};

export type ScopeOrderBy = {
  scope?: Maybe<Sort>;
  scopeGroupName?: Maybe<Sort>;
};

export type Query = {
  __typename?: "Query";
  roles: Nodes<Role>;
  scopes: Nodes<Scope>;
};

export type QueryRolesArgs = {
  search?: Maybe<Scalars["String"]>;
  filters?: Maybe<RolesFilters>;
  pagination?: Maybe<PaginationOffset>;
  orderBy?: Maybe<RolesOrderBy>;
};

export type QueryScopesArgs = {
  roleId: Scalars["ID"];
  pagination?: Maybe<PaginationOffset>;
  orderBy?: Maybe<ScopeOrderBy>;
};

export type Mutation = {
  __typename?: "Mutation";
  /** Update a privilege for a Role and a slug */
  toggleScopeWithRoleId?: Maybe<Scalars["Void"]>;
  grantAllScopesToRoleId?: Maybe<Scalars["Void"]>;
  denyAllScopesToRoleId?: Maybe<Scalars["Void"]>;
  /** Create a new Role */
  createRole?: Maybe<Role>;
  /** Update a Role */
  updateRole?: Maybe<Role>;
  /**
   * Delete a Role,
   * this mutation will remove all privileges of the role
   * and will set the RoleID of the delete role users
   * to the default role (see options.default_role)
   */
  deleteRole?: Maybe<Role>;
  syncScopes?: Maybe<Scalars["Boolean"]>;
};

export type MutationToggleScopeWithRoleIdArgs = {
  roleId: Scalars["ID"];
  scopeId: Scalars["ID"];
};

export type MutationGrantAllScopesToRoleIdArgs = {
  roleId: Scalars["ID"];
};

export type MutationDenyAllScopesToRoleIdArgs = {
  roleId: Scalars["ID"];
};

export type MutationCreateRoleArgs = {
  name: Scalars["String"];
};

export type MutationUpdateRoleArgs = {
  data: RoleInput;
};

export type MutationDeleteRoleArgs = {
  id: Scalars["ID"];
};
export type HasAccessOptions = {
  roleId: number;
  slug: string;
  scopes: string[];
  all?: boolean;
};
