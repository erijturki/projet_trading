import type { UserContext } from "../@types/context";
import { ApolloError } from "apollo-server-errors";
import jwt, { TokenExpiredError } from "jsonwebtoken";

export async function decode(
  authorization?: string
): Promise<UserContext | null> {
  if (!authorization) {
    return null;
  }
  const parts = authorization.split(" ");
  if (parts.length === 2) {
    const scheme = parts[0];
    const credentials = parts[1];

    if (/^Bearer$/i.test(scheme)) {
      const token = credentials;
      try {
        const user = jwt.verify(token, config.jwt_secret);
        return (user as UserContext) || null;
      } catch (err) {
        if (err instanceof TokenExpiredError) {
          throw new ApolloError(
            "Session expired, please login again.",
            "SESSION_EXPIRED"
          );
        }
        throw new ApolloError("Invalid Token format", "UNAUTHENTICATED");
      }
    }
  }
  throw new ApolloError(
    "Format is Authorization: Bearer [token]",
    "BAD_USER_INPUT"
  );
}
