import sequelize from "@exiry/core/models/db";
import { DataTypes, Model } from "sequelize";

export interface UsersRoleScope {
  id: number;
  roleId: number;
  scopeId: number;
}

export type UsersRoleScopeCreationAttributes = Omit<UsersRoleScope, "id">;

export interface UsersRoleScope_Instance
  extends Model<UsersRoleScope, UsersRoleScopeCreationAttributes>,
    UsersRoleScope {
  createdAt: Date;
}

const UsersRoleScope = sequelize.define<UsersRoleScope_Instance>(
  "UsersRoleScope",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    roleId: {
      type: DataTypes.INTEGER({ length: 3 }).UNSIGNED,
      allowNull: false,
      field: "role_id",
    },
    scopeId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      field: "scope_id",
    },
  },
  {
    tableName: "users_roles_scopes",
    timestamps: true,
    updatedAt: false,
  }
);
UsersRoleScope.sync({ alter: true });

export default UsersRoleScope;
