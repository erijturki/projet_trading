import User from "@main/plugins/users/models/User.model";
import UsersRole from "./UsersRole.model";
import ScopeGroup from "./ScopeGroup.model";
import Scope from "./Scope";
import UsersRoleScope from "./UsersRoleScope.model";

User.belongsTo(UsersRole, {
  as: "role",
  foreignKey: "roleId",
  targetKey: "id",
});
UsersRole.hasMany(User, {
  as: "users",
  foreignKey: "roleId",
});
ScopeGroup.hasMany(Scope, {
  as: "scopes",
  foreignKey: "scopeGroupId",
});

Scope.belongsTo(ScopeGroup, {
  as: "group",
  foreignKey: "scopeGroupId",
});

Scope.hasMany(UsersRoleScope, {
  as: "usersRoles",
  foreignKey: "scopeId",
});

UsersRole.belongsToMany(Scope, {
  through: UsersRoleScope,
  as: "scopes",
});

export { UsersRole, ScopeGroup, Scope, UsersRoleScope };
