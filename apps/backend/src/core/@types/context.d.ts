import { ExpressContext } from "apollo-server-express";

export interface UserContext {
  id: number;
  email: string;
  fullName?: string;
  roleId: number;
  isAdmin?: boolean;
}

export interface Context extends ExpressContext {
  user: UserContext | null;
  privilege: string | null;
  ip: string | null;
  agent: string | null;
}
