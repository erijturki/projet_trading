import { ApolloError } from "apollo-server-express";

/**
 * Handle none "normal" errors to Sentry and logger if production
 * and to console and Apollo if not
 * @throws {Apollo Error}
 */
export function errorHandler(
  error: unknown,
  message: string = "Server is having issues processing the request",
  code: string = "SERVER_ERROR"
): never {
  if (process.env.NODE_ENV === "production") {
    logger.error(error);
    Sentry.captureException(error);
    throw new ApolloError(message, code);
  } else {
    console.error(error);
    if (typeof error === "string") {
      throw new ApolloError(error);
    }
    throw error;
  }
}
