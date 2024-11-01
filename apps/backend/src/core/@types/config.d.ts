import { Dialect } from "sequelize";

export interface DBConfig {
  username: string;
  password: string;
  database: string;
  port?: number;
  host: string;
  dialect: Dialect;
  tablePrefix: string;
}

export interface UrlsConfig {
  frontendCustomer: string;
  frontendStaff: string;
  server: string;
}

export interface EmailConfig {
  host: string;
  secure: boolean;
  require_TLS: boolean;
  port: number;
  username: string;
  password: string;
}

export interface ProjectLogoConfig {
  link: string;
  alt?: string;
  url: string;
  width: number;
  height: number;
}
export interface ProjectConfig {
  name: string;
  address: string;
  logo: ProjectLogoConfig;
}

export default interface Config {
  jwt_secret: string;
  port: number;
  cleanOnStart: boolean;
  db: DBConfig;
  urls: UrlsConfig;
  email: EmailConfig;
  third_party: any;
  project: ProjectConfig;
  [key: string]: any;
}
