const sentry = require("@sentry/node");

global.Sentry = sentry;
sentry.init({
  dsn: process.env.SENTRY_SDN,
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
});

// Global catch error function
global.catchError = (error, exit = false) => {
  Sentry.captureException(error);
  logger.error("Error ! Unhandled exception.");
  logger.error(error);
  if (exit === true) {
    logger.warn("About to exit with code: 1");
    Sentry.close(2000).then(function () {
      process.exit(1);
    });
  }
};
