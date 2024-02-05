import { config as configEnv } from "dotenv";
import config from "../../exiry.config.json";

logger.info("Loading the server config...");
logger.info("Getting the NODE_ENV...");

configEnv();

let env: string = config.default_dev_env;
if (process.env.NODE_ENV) {
  env = process.env.NODE_ENV;
  logger.info("NODE_ENV found, value: " + env);
} else {
  logger.info("NODE_ENV not found, resorting to default value: " + env);
}

logger.info("Loading the server config for ENV: " + env);

// @ts-ignore
if (config[env]) {
  logger.info("Config [ " + env + " ] loaded.");
} else {
  const error = "No config for [ " + env + " ] available.";
  logger.error(error);
  Sentry.captureException(new Error(error));
  Sentry.close(2000).then(function () {
    logger.info("About to exit with code: 1");
    process.exit(1);
  });
}

// Setting the config in the global
// @ts-ignore
config[env].env = env;
// @ts-ignore
config[env].default_port = config.default_port;

// @ts-ignore
config[env].project = config.project;

// @ts-ignore
global.config = config[env];

// SQL DB config
const dbConfig = global.config.db || {};
global.config.db = {
  ...dbConfig,
  username: process.env.NODE_ENV_SQL_DB_USER || dbConfig.username,
  password: process.env.NODE_ENV_SQL_DB_PWD || dbConfig.password,
  database: process.env.NODE_ENV_SQL_DB_NAME || dbConfig.database,
  port: process.env.NODE_ENV_SQL_DB_PORT || dbConfig.port,
  host: process.env.NODE_ENV_SQL_DB_HOST || dbConfig.host,
  tablePrefix: process.env.NODE_ENV_SQL_DB_PREFIX || dbConfig.tablePrefix,
  dialect: "mysql",
};

// Email config
const emailConfig = global.config.email || {};
global.config.email = {
  ...emailConfig,
  host: process.env.NODE_ENV_EMAIL_HOST || emailConfig.host,
  secure: Boolean(process.env.NODE_ENV_EMAIL_SECURE || emailConfig.secure),
  require_TLS: Boolean(
    process.env.NODE_ENV_EMAIL_REQUIRE_TLS || emailConfig.require_TLS
  ),
  port: process.env.NODE_ENV_EMAIL_PORT
    ? parseInt(process.env.NODE_ENV_EMAIL_PORT)
    : emailConfig.port,
  username: process.env.NODE_ENV_EMAIL_USER || emailConfig.username,
  password: process.env.NODE_ENV_EMAIL_PWD || emailConfig.password,
};

// JWT Secret
global.config.jwt_secret =
  process.env.NODE_ENV_JWT_SECRET || global.config.jwt_secret;

// Port
global.config.port = process.env.NODE_ENV_PORT
  ? parseInt(process.env.NODE_ENV_PORT)
  : global.config.port;

// URLs
const urlsConfig = global.config.urls || {};
global.config.urls = {
  ...urlsConfig,
  frontendCustomer:
    process.env.NODE_ENV_URL_FRONTEND_CUSTOMER || urlsConfig.frontendCustomer,
  frontendStaff:
    process.env.NODE_ENV_URL_FRONTEND_STAFF || urlsConfig.frontendStaff,
  server: process.env.NODE_ENV_URL_SERVER || urlsConfig.server,
};

// Third party
const thirdPartyConfig = global.config.third_party || {};
global.config.third_party = {
  ...thirdPartyConfig,
  AZURE_STORAGE_CONNECTION_STRING:
    process.env.AZURE_STORAGE_CONNECTION_STRING ||
    thirdPartyConfig.azureStorageConnectionString,
  cegidUsername: process.env.CEGID_API_USER || thirdPartyConfig.cegidUsername,
  cegidDomain: process.env.CEGID_API_DOMAIN || thirdPartyConfig.cegidDomain,
  cegidPassword:
    process.env.CEGID_API_PASSWORD || thirdPartyConfig.cegidPassword,
  cegidURL: process.env.CEGID_API_URL || thirdPartyConfig.cegidURL,
  openaiKey: thirdPartyConfig.OPENAI_API_KEY,
};
