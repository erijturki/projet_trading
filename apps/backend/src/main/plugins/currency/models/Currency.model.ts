import sequelize from "@exiry/core/models/db";
import { DataTypes, Model, Optional } from "sequelize";

export interface CurrencyAttributes {
  id: number;
  name: string;
  symbol: string;
  decimals: number;
  isBlocked: boolean;

  __typename?: "Currency";
}

export interface CurrencyCreationAttributes
  extends Optional<CurrencyAttributes, "id" | "isBlocked"> {}

export interface CurrencyInstance
  extends Model<CurrencyAttributes, CurrencyCreationAttributes>,
    CurrencyAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const Currency = sequelize.define<CurrencyInstance>(
  "Currency",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    symbol: {
      type: DataTypes.STRING(3),
      allowNull: false,
      defaultValue: null,
    },
    decimals: {
      type: DataTypes.INTEGER({ length: 1 }).UNSIGNED,
      defaultValue: 2,
      allowNull: false,
    },
    isBlocked: {
      type: DataTypes.BOOLEAN,
      field: "is_blocked",
      allowNull: false,
      defaultValue: false,
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "Currency",
      set: () => {
        throw new Error("Do not try to set the `__resolveType` value!");
      },
    },
  },
  {
    tableName: "currencies",
  }
);

// Define the graphQL names
export const gqlNames: string[] = ["Currency"];

export default Currency;
