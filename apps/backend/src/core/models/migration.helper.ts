import db from "@exiry/core/models/db";
import DBVersion from "@exiry/core/models/DBVersion.model";
import { trimSQLString as tSQL } from "@exiry/utils/sql.utils";
import fs from "fs";
import path from "path";

type MigrationFile = {
  version: string;
  label: string;
  file: string;
};

const basename = path.basename(__filename);

// Create table DBVersion if doesn't exist
export async function upgrade() {
  const migrationsFolder = "../../main/migrations/";
  const migrationsPath = path.join(__dirname, migrationsFolder);

  if (!fs.existsSync(migrationsPath)) {
    fs.mkdirSync(migrationsPath, { recursive: true });
  }

  const files = fs.readdirSync(migrationsPath, {
    withFileTypes: false,
  }) as string[];

  let migrations: MigrationFile[] = [];

  for (const file of files) {
    const isValidJS = isValidJsFile(file);
    if (file && isValidJS) {
      const migration = explodeNameToObject(file);
      migrations.push(migration);
    }
  }

  migrations = migrations.sort();
  // If there is no migration to execute, return true
  if (files.length <= 0) return true;
  // Check current DB version
  await DBVersion.sync();
  const currentVersion = await DBVersion.findOne({
    attributes: ["version"],
    order: [["version", "DESC"]],
    limit: 1,
  });

  const lastMigration = migrations[files.length - 1];
  const cVersion = currentVersion ? currentVersion.version : null;

  if (!lastMigration) {
    logger.info(`[DB] No migration needed.`);
    console.log("\n");
    return;
  }

  logger.info("[DB] DB current version: " + (cVersion || "initial"));
  let i = 0;
  // Check next version
  if (cVersion !== lastMigration.version) {
    const toDoMigrations = migrations.filter((file) => {
      return !cVersion || file.version > cVersion;
    });
    for (const migrationFile of toDoMigrations) {
      const transaction = await db.transaction();
      try {
        const migration = await import(migrationsFolder + migrationFile.file);
        if (typeof migration.up === "function") {
          await migration.up(transaction);
        } else if (typeof migration.up === "string") {
          await db.query(tSQL(migration.up), { transaction });
        } else if (Array.isArray(migration.up)) {
          for (const up of migration.up) {
            await db.query(tSQL(up), { transaction });
          }
        }
        // Insert into DB
        await DBVersion.create(
          {
            version: migrationFile.version,
            label: migrationFile.label,
            executedAt: new Date(),
          },
          { transaction }
        );
        logger.info(
          "[DB] DB migrated to " +
            migrationFile.version +
            " label: " +
            migrationFile.label
        );
        i++;
        await transaction.commit();
      } catch (error) {
        console.error(error);
        logger.error(error);
        await transaction.rollback();
        throw error;
      }
    }
  }
  if (i) logger.info(`[DB] Migration completed, ${i} migration(s) executed.`);
  else logger.info(`[DB] No migration needed.`);
  console.log("\n");
  return true;
}

function explodeNameToObject(fileName: string): MigrationFile {
  const fParts = fileName.split("-");
  return {
    version: fParts[0],
    label: fParts.slice(1).join(" ").replace(".js", "").replace(".ts", ""),
    file: fileName,
  };
}

function isValidJsFile(fileName: string) {
  if (!fileName) return false;
  return (
    fileName.indexOf(".") !== 0 &&
    fileName.indexOf("index.js") !== 0 &&
    fileName !== basename &&
    (fileName.slice(-3) === ".js" || fileName.slice(-3) === ".ts")
  );
}
