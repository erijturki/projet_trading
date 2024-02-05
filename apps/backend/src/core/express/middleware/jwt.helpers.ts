import { UserContext } from "@exiry/core/@types/context";
import { NextFunction, Request, Response } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";

export function verify(context: any) {
  if (!context || !context.Authorization) return false;

  const parts = context.Authorization.split(" ");
  if (parts.length !== 2) return false;

  const scheme = parts[0];
  const token = parts[1];
  if (!/^Bearer$/i.test(scheme) || !token) {
    return false;
  }

  try {
    return jwt.verify(token, config.jwt_secret);
  } catch (error) {
    console.log(error);
  }
}

export type RequestWithUser = Request & { user: UserContext };

export function auth(_req: Request, res: Response, next: NextFunction) {
  const req = _req as RequestWithUser;
  try {
    const authorization = req.header("Authorization");
    req.user = decode(authorization || "");
    next();
  } catch (error) {
    // @ts-ignore
    res.status(401).json({ msg: error.message });
    return;
  }
}

function decode(authorization: string) {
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
          throw new Error("Session expired, please login again.");
        }
        throw new Error("Invalid Token format.");
      }
    }
  }
  throw new Error("Format is Authorization: Bearer [token]");
}
