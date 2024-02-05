import jwt from "jsonwebtoken";
import { ApolloError } from "apollo-server-express";

export function onConnect(params: any, pubsub: any) {
  try {
    if (!params.authorization) {
      const error = "No authorization is present.";
      throw new ApolloError(error, "NOT_AUTHENTICATED");
    }
    const parts = params.authorization.split(" ");
    if (parts.length < 2) {
      const error = "Bad authorization header is present.";
      throw new ApolloError(error, "NOT_AUTHENTICATED");
    }

    const token = parts[1];
    const user = jwt.verify(token, config.jwt_secret, {
      algorithms: ["HS256"],
    });

    return {
      user,
      pubsub,
    };
  } catch (error) {
    logger.error(error);
    const _error = "You are not authenticated.";
    throw new ApolloError(_error, "NOT_AUTHENTICATED");
  }
}
