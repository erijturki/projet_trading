import { fn, Model, DataTypes } from "sequelize";
import sequelize from "@exiry/core/models/db";

interface DBVersionAttributes {
  id: number;
  version: string;
  label?: string;
  executedAt: Date;
}

interface DBVersionCreationAttributes {
  version: string;
  label?: string;
  executedAt: Date;
}

interface DBVersionInstance
  extends Model<DBVersionAttributes, DBVersionCreationAttributes>,
    DBVersionAttributes {}

const DBVersion = sequelize.define<DBVersionInstance>(
  "DBVersion",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    version: {
      type: DataTypes.STRING(12),
      allowNull: false,
    },
    label: {
      type: DataTypes.STRING(200),
      allowNull: true,
      defaultValue: null,
    },
    executedAt: {
      field: "executed_at",
      type: DataTypes.DATE,
      allowNull: false,
      /**
       * if to MySQL, change to sequelize.fn("NOW"),
       * if to MsSQL, change to sequelize.fn("GETDATE"),
       * */
      defaultValue: fn("NOW"),
    },
  },
  {
    tableName: "db_version",
    timestamps: false,
  }
);

export default DBVersion;
