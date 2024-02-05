import { ApolloError } from "apollo-server-express";

export const isProduction = ["master", "production"].includes(
  process.env.NODE_ENV || ""
);

export function handleException(error: unknown) {
  if (isProduction) {
    console.error(error);
    Sentry.captureException(error);
  } else {
    console.error(error);
  }
}

export function handleExceptionApollo(
  error: unknown,
  message = "Error processing the request",
  code = "SERVER_ERROR"
): never {
  if (isProduction) {
    logger.error(error);
    Sentry.captureException(error);
    throw new ApolloError(message, code);
  } else {
    console.error(error);
    throw error;
  }
}
