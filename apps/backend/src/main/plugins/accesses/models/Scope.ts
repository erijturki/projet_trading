import sequelize from "@exiry/core/models/db";
import { DataTypes, Model, Optional } from "sequelize";

export interface ScopeAttributes {
  id: number;
  scopeGroupId: number;
  slug: string;
  nameFr?: string;
  nameEn?: string;
  __typename?: "Privilege";
}

/**
 * We have to declare the {@type}Attributes to
 * tell Sequelize and TypeScript that the property id,
 * in this case, is optional to be passed at creation time
 */
export interface ScopeAttributesAttributes
  extends Optional<ScopeAttributes, "id"> {}

export interface ScopeInstance
  extends Model<ScopeAttributes, ScopeAttributesAttributes>,
    ScopeAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const Scope = sequelize.define<ScopeInstance>(
  "Scope",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
      unique: true,
    },
    scopeGroupId: {
      type: DataTypes.INTEGER.UNSIGNED,
      field: "scope_group_id",
    },
    slug: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    nameFr: {
      type: DataTypes.STRING(50),
      defaultValue: "",
      field: "name_fr",
    },
    nameEn: {
      type: DataTypes.STRING(50),
      defaultValue: "",
      field: "name_en",
    },

    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "Scope",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "scopes",
  }
);
export default Scope;
