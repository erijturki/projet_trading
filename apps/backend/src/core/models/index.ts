import db from "./db";
import { upgrade } from "./migration.helper";

export async function start() {
  logger.info("Database connection");
  logger.info("DB Name: " + db.config.database);
  logger.info("DB Host: " + db.config.host);
  logger.info("DB Authenticate into DB...");
  await db
    .authenticate()
    .then(async () => {
      logger.info("[DB] DB connection: OK\n");
      await upgrade();
    })
    .catch((error) => catchError(error, true));
}

export { db };
