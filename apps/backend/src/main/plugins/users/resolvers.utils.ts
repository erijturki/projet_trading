import { Context } from "@exiry/core/@types/context";
import { Language } from "@exiry/core/@types/languages.gql";
import {
  requestedFields,
  RequestedFieldsData,
} from "@exiry/utils/graphql.utils";
import { getOption } from "@exiry/utils/options.utils";
import { createActivityLog } from "@main/plugins/activity-logs/helpers";
import { ApolloError } from "apollo-server-express";
import crypto from "crypto";
import { GraphQLResolveInfo } from "graphql";
import jsonwebtoken from "jsonwebtoken";
import type { UserFilters } from "./@types";
import * as helpers from "./helpers";

export async function _handleLoginOps(
  email: string,
  ctx: Context,
  info: GraphQLResolveInfo
) {
  const requestedAttr = requestedFields(info);
  const userRequestedAttrs = requestedAttr?.children?.user.fields || [];

  const fields = new Set(["id", "isActive", ...userRequestedAttrs]);

  // Check for user email is activated
  const valdnIsRequired = await getOption(
    "require_email_validation_to_login",
    "boolean"
  );
  if (valdnIsRequired) {
    fields.add("isEmailValid");
  }

  const users = await helpers.getData({
    attributes: { fields },
    filters: {
      email: [email],
    },
  });
  const user = users[0] || null;

  // Type protection
  if (!user) {
    createActivityLog(`Failed login attempt (login: ${email})`);
    const error = "Bad email or password.";
    throw new ApolloError(error, "BAD_USER_PASSWORD");
  }

  // Get the user if active
  if (!user.isActive) {
    createActivityLog(`Disabled user (login: ${email}) tried to connect`);
    const error = "User is disabled.";
    throw new ApolloError(error, "USER_DEACTIVATED");
  }

  // Check for user email is activated
  if (valdnIsRequired && !user.isEmailValid) {
    createActivityLog(
      `None activated email user (login: ${email}) tried to connect`
    );
    const error =
      "Email is not active, this is required by the app configuration.";
    throw new ApolloError(error, "EMAIL_NOT_ACTIVE");
  }

  // Generate the Json Web Token
  const sessionLifeSpan = await getOption("session_lifespan");
  const token = jsonwebtoken.sign(
    {
      id: user.id,
      email: user.email,
    },
    config.jwt_secret,
    { expiresIn: sessionLifeSpan || "1w" }
  );

  // Save user login data
  helpers.handleLoginDB(user.id, ctx);
  createActivityLog(`New successful login`, user.id);

  return { token, user };
}

export function _getUserWithInfo(
  filters: UserFilters,
  info: GraphQLResolveInfo
) {
  const attributes = requestedFields(info);
  return _getUser(filters, attributes);
}

export async function _getUser(
  filters: UserFilters,
  attributes?: RequestedFieldsData
) {
  const users = await helpers.getData({
    attributes,
    filters,
  });
  return users[0] || null;
}

/**
 * Send and email to user
 * if require_email_validation is true, then the user needs to be deactivated
 * and we send an activation email request, or we just send a simple notification email
 */
type UserDataForSignUp = {
  firstName: string;
  lastName: string;
  email: string;
};
export async function _handleEmailOnSignUp(data: UserDataForSignUp) {
  const requiredEmailValidation = await getOption(
    "use_email_validation",
    "boolean"
  );

  if (requiredEmailValidation && services.email) {
    throw new Error("Email validation is required but EmailService is down");
  }

  // TODO add user validation before access
  const from = await getOption("platform_support_email");
  const _options = {
    template: "new-user-email-activation-request",
    to: `${data.firstName} ${data.lastName} <${data.email}>`,
    context: {
      firstName: data.firstName,
      lastName: data.lastName,
      emailVerificationUrl: data.email,
      token: "",
    },
    from: from!,
  };

  if (requiredEmailValidation) {
    _options.template = "new-user-email-activation-request";
    const users = await helpers.getData({
      attributes: { fields: new Set(["id", "email"]) },
      filters: { email: [data.email!] },
    });

    const user = users[0] || null;
    if (!user) {
      throw new Error("User is undefined");
    }

    // Generate a token and save in to the DB
    const _md5Hash = crypto.createHash("md5");
    const phrase = `user-${user.id}-${user.email}`;
    const emailActivationKey = _md5Hash.update(phrase).digest("hex");

    await helpers.update(user.id, {
      emailActivationKey,
      isEmailValid: false,
    });

    _options.context.token = emailActivationKey;
  }

  services.email!.send!(_options);
}

export async function getUserForEmail(id: string) {
  const user = await helpers.getUserForEmail({ id });

  return {
    to: `${user.firstName} ${user.lastName} <${
      user.email || user.archivedEmail
    }>`,
    language: user.language as Language,
    user,
  };
}
export async function getUserForEmailWithEmail(email: string) {
  const user = await helpers.getUserForEmail({ email });

  return {
    to: `${user.firstName} ${user.lastName} <${
      user.email || user.archivedEmail
    }>`,
    language: user.language as Language,
    user,
  };
}
