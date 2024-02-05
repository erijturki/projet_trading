import type { SentMessageInfo, Transporter } from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import type { Logger } from "winston";
import type Config from "./config";
import { Language } from "./languages.gql";

export type SendMailOptions = Mail.Options & {
  template: string;
  language?: Language | null;
  context?: { [name: string]: any };
  to: Mail.Options["to"];
};

interface EmailService {
  transporter: Transporter;
  send: (mailOptions: SendMailOptions) => Promise<SentMessageInfo> | never;
  render: (mailOptions: SendMailOptions) => Promise<Mail.Options> | never;
}

interface Services {
  email?: EmailService;
}

declare global {
  var services: Services;
  var logger: Logger;
  var config: Config;
  var Sentry: any;
  var catchError: (error: any, exit?: boolean) => void;
}

export type ValueOf<T> = T[keyof T];

export default global;
