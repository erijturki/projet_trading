import { Sequelize } from "sequelize";
import { sqLogger } from "../libraries/logger.lib";

logger.info("[DB] Initialization of the db configuration");

const dbConfig = config.db;

const tablePrefix = dbConfig.tablePrefix || "tbl_";

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    ...dbConfig,
    hooks: {
      beforeDefine: function (columns, model) {
        model.tableName = tablePrefix + model.tableName;
      },
    },
    define: {
      timestamps: true,
      underscored: true,
    },
    logging: (...msg) => sqLogger.info(msg[0]),
  }
);

export function tableName(tableName: string): string {
  return tablePrefix + tableName;
}

export default sequelize;
