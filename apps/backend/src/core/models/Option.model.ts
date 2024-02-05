import { Model, DataTypes } from "sequelize";
import sequelize from "@exiry/core/models/db";

export interface OptionAttributes {
  id: number;
  name: string;
  value?: string | null;
}

export interface OptionCreationAttributes {
  name: string;
  value: string | null;
}

export interface OptionInstance
  extends Model<OptionAttributes, OptionCreationAttributes>,
    OptionAttributes {}

const Option = sequelize.define<OptionInstance>(
  "Option",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    value: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    tableName: "options",
  }
);

export default Option;
