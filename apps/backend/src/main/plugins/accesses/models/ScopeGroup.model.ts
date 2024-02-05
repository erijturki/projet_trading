import sequelize from "@exiry/core/models/db";
import { DataTypes, Model, Optional } from "sequelize";
import { ScopeInstance } from "./Scope";

interface ScopeGroupAttributes {
  id: number;
  name: string;
  slug: string;
  __typename?: "Access";
}

/**
 * We have to declare the {@type}Attributes to
 * tell Sequelize and TypeScript that the property id,
 * in this case, is optional to be passed at creation time
 */
interface ScopeGroupAttributesAttributes
  extends Optional<ScopeGroupAttributes, "id"> {}

export interface ScopeGroupInstance
  extends Model<ScopeGroupAttributes, ScopeGroupAttributesAttributes>,
    ScopeGroupAttributes {
  createdAt?: Date;
  updatedAt?: Date;
  scopes?: ScopeInstance[];
}

const ScopeGroup = sequelize.define<ScopeGroupInstance>(
  "ScopeGroup",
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
    slug: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "ScopeGroup",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "scope_groups",
  }
);

// Define the graphQL names
export const gqlNames: string[] = ["Access", "Accesses"];

export default ScopeGroup;
