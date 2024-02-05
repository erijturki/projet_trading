import sequelize from "@exiry/core/models/db";
import { DataTypes, Model, Optional } from "sequelize";

export interface UserRoleAttributes {
  id: number;
  name: string;
  __typename?: "Role";
}

/**
 * We have to declare the {@type}Attributes to
 * tell Sequelize and TypeScript that the property id,
 * in this case, is optional to be passed at creation time
 */
export interface UserRoleAttributesAttributes
  extends Optional<UserRoleAttributes, "id"> {}

export interface UserRoleInstance
  extends Model<UserRoleAttributes, UserRoleAttributesAttributes>,
    UserRoleAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const UsersRole = sequelize.define<UserRoleInstance>(
  "UsersRole",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "Role",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "users_roles",
  }
);

// Define the graphQL names
export const gqlNames: string[] = ["Role"];

export default UsersRole;
