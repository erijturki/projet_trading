import type { Context } from "@exiry/core/@types/context";
import { Language } from "@exiry/core/@types/languages.gql";
import * as fileUtils from "@exiry/utils/files.utils";
import { requestedFields } from "@exiry/utils/graphql.utils";
import { getOption } from "@exiry/utils/options.utils";

import { createActivityLog } from "@main/plugins/activity-logs/helpers";
import { ApolloError } from "apollo-server-express";
import crypto from "crypto";
import { GraphQLResolveInfo } from "graphql";

import { getAllScopeGroupsGranted, getScopes } from "../accesses/helpers";
import { ScopeGroupInstance } from "../accesses/models/ScopeGroup.model";
import type {
  MutationCreateUserArgs,
  MutationDeleteUserArgs,
  MutationForgetPasswordArgs,
  MutationLoginArgs,
  MutationResetPasswordArgs,
  MutationSetUserMode,
  MutationSignUpArgs,
  MutationToggleAdminArgs,
  MutationUpdateMyPasswordArgs,
  MutationUpdateMyProfileArgs,
  MutationUpdateUserArgs,
  QueryUserArgs,
  QueryUsersArgs,
  User,
} from "./@types";
import * as helpers from "./helpers";
import { UserInstance } from "./models/User.model";
import * as resolversUtils from "./resolvers.utils";
import * as validators from "./validators";

interface createUserBusinessUnit {
  userId: number;
  businessUnitId: number;
}

const resolvers = {
  User: {
    async profileImage({ profileImage }: UserInstance) {
      return helpers.renderProfilePicture(profileImage || null);
    },
    async role(
      parent: UserInstance,
      _: any,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const { id, isAdmin, roleId } = parent;
      const attributes = requestedFields(info);
      console.log({ id, isAdmin });
      let scopesGroups: ScopeGroupInstance[] = [];
      if (roleId) {
        if (!isAdmin) {
          scopesGroups = await getScopes({
            roleId: roleId.toString(),
            attributes: attributes.children?.scopesGroups,
          });
          return {
            ...parent.role.dataValues,
            scopesGroups,
          };
        } else {
          scopesGroups = await getAllScopeGroupsGranted();
          return {
            id: "0",
            name: "Super Admin",
            scopesGroups,
          };
        }
      }
    },
  },
  Query: {
    async me(_: any, _args: any, ctx: Context, info: GraphQLResolveInfo) {
      const { user } = ctx;
      return resolversUtils._getUserWithInfo({ id: [user!.id] }, info);
    },

    async user(
      _: any,
      { id, idType }: QueryUserArgs,
      _ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      const filterBy = idType === "EMAIL" ? "email" : "id";
      return resolversUtils._getUserWithInfo({ [filterBy]: [id] }, info);
    },

    async users(
      _: any,
      args: QueryUsersArgs,
      _ctx: any,
      info: GraphQLResolveInfo
    ) {
      // Get user the returns it
      // let filters = { archivedEmail: null } as UserFilters;
      const attributes = requestedFields(info);
      return await helpers.getData({ ...args, attributes }, true);
    },
  },

  Mutation: {
    async login(
      _: unknown,
      { email, password }: MutationLoginArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      if (!(await helpers.isLoginCheck(email))) {
        createActivityLog(`Failed login attempt (login: ${email})`);
        const error = "Users are not allowed to this dashboard";
        throw new ApolloError(error, "BAD_USER");
      }
      // Get the user ID
      try {
        await helpers.verifyEmailPassword(email, password);
      } catch (err) {
        console.log(err);
        createActivityLog(`Failed login attempt (login: ${email})`);
        const error = "Bad email or password.";
        throw new ApolloError(error, "BAD_USER");
      }

      return resolversUtils._handleLoginOps(email, ctx, info);
    },

    async loginByCC(
      _: any,
      { email, password }: MutationLoginArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      // CC for Customer Contact
      if (!(await helpers.isCCLoginCheck(email))) {
        createActivityLog(`Failed login attempt (login: ${email})`);
        const error = "User is not a client.";
        throw new ApolloError(error, "BAD_USER");
      }
      try {
        await helpers.verifyEmailPassword(email, password);
      } catch (err) {
        console.log(err);
        createActivityLog(`Failed login attempt (login: ${email})`);
        const error = "Bad email or password.";
        throw new ApolloError(error, "BAD_USER");
      }

      return resolversUtils._handleLoginOps(email, ctx, info);
    },

    async loginWithToken(
      _: any,
      _args: any,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      // @ts-ignore handled by @isAuthenticated
      return resolversUtils._handleLoginOps(ctx.user.email, ctx, info);
    },

    async signUp(
      _: any,
      { data }: MutationSignUpArgs,
      _ctx: Context,
      info: GraphQLResolveInfo
    ) {
      // Data validation
      try {
        validators.signUp.validate(data, { abortEarly: false });
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      // Check existent users with the email
      const users = await helpers.getData({
        attributes: { fields: new Set(["id"]) },
        filters: { email: [data.email!] },
      });

      if (users.length > 0) {
        createActivityLog(
          `An existing user (${data.email}) trying to create an account`
        );
        const error = "Email already in use.";
        throw new ApolloError(error, "EMAIL_EXISTS");
      }

      // Create the user
      try {
        // Get default Role
        const roleId = parseInt((await getOption("default_role")) || "");
        const newUser = await helpers.create({ ...data, roleId });
        // Asynchronously handle user email notification and activation
        resolversUtils._handleEmailOnSignUp(data).catch(catchError);
        return resolversUtils._getUserWithInfo({ id: [newUser.id] }, info);
      } catch (error) {
        createActivityLog(
          `Something wrong when trying to save: ${data.email}.`
        );
        catchError(error);
        throw new ApolloError("Error creating the user", "SERVER_ERROR");
      }
    },

    async forgetPassword(
      _: any,
      { email }: MutationForgetPasswordArgs,
      { ip, agent }: Context
    ): Promise<boolean> {
      if (!services.email) {
        catchError(
          new Error("Email service is down / mutation.forgetPassword")
        );
        throw new ApolloError("Email service is down", "EMAIL_SERVICE_DOWN");
      }

      // Data validation
      try {
        validators.email.validate(email);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }
      // Check the options if the system will display non-found email errors
      const [ignoreNotFoundEmail, data] = await Promise.all([
        getOption("ignore_not_found_email_on_forget_password", "boolean"),
        resolversUtils.getUserForEmailWithEmail(email),
      ]);
      if (!data.user) {
        if (ignoreNotFoundEmail) {
          logger.error(
            `Forget password operation failed: no email found (${email})`
          );
          return true;
        } else {
          const error = "Email does not exist on the database";
          throw new ApolloError(error, "BAD_USER");
        }
      }

      // Generate a token and save in to the DB
      const newPassKey = crypto.randomBytes(64).toString("hex");

      try {
        await helpers.update(data.user.id, {
          newPassKey,
          newPassKeyRequestedAt: new Date(),
          newPassKeyRequestedIp: ip,
          newPassKeyRequestedAgent: agent,
        });
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
      const link = "auth/reset-password/" + newPassKey;

      const resetPasswordLink = fileUtils.frontUrl(link, false);
      // Prepare data for the email
      const options = {
        template: "user-forget-password-request",
        subject: "user-forget-password-subject",
        language: data.user.language as Language,
        to: data.to,
        context: {
          firstName: data.user.firstName,
          lastName: data.user.lastName,
          resetPasswordLink,
          ip,
          agent,
        },
      };
      await services.email.send!(options);
      createActivityLog("A user requested a Forget password", data.user.id);

      return true;
    },

    async resetPassword(
      _: any,
      { token, newPassword }: MutationResetPasswordArgs,
      { ip, agent }: Context
    ): Promise<boolean> {
      // Data validation
      try {
        validators.password.validate(newPassword);
      } catch (error) {
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      // Check if token exists and not used
      let userId: number | null = null;
      try {
        userId = await helpers.getUserByNewPassKey(token);
      } catch (error) {
        // @ts-ignore
        throw new ApolloError(error.message, "BAD_RESET_TOKEN");
      }

      // Update the password
      try {
        await helpers.updateUserPassword(userId, newPassword);
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }

      let from = "";
      try {
        from = (await getOption("platform_support_email")) || "";
      } catch (error) {
        catchError(error);
        const _error = "No default sender email";
        throw new ApolloError(_error, "SERVER_ERROR");
      }

      createActivityLog("User resets its password.", userId);

      // Notify the user
      (async () => {
        if (!services.email) {
          const e = new Error("Email service is down / mutation.resetPassword");
          catchError(e);
        } else {
          const data = await resolversUtils.getUserForEmail(userId.toString());
          const options = {
            template: "user-password-reset",
            subject: "user-password-reset-subject",
            to: data.to,
            from: from!,
            language: data.user.language as Language,
            context: {
              ...data.user,
              ip,
              agent,
            },
          };
          await services.email.send!(options);
        }
      })().catch(catchError);

      return true;
    },

    async updateMyPassword(
      _: any,
      args: MutationUpdateMyPasswordArgs,
      { user }: Context
    ): Promise<boolean> {
      // Data validation
      try {
        await validators.updateMyPassword.validateAsync(args);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        console.log(error);
        // @ts-ignore
        throw new ApolloError(error.details[0].message, error.details.message);
      }

      // Check for the password
      try {
        await helpers.verifyEmailPassword(user!.email, args.oldPassword);
      } catch {
        createActivityLog(
          `Failed updating password attempt (email: ${user!.email})`
        );
        throw new ApolloError("Bad password.", "BAD_USER");
      }

      // Update the password
      try {
        await helpers.updateUserPassword(user!.id, args.newPassword);
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }

      // Save into the log
      createActivityLog(`User changed its password`, user!.id);

      return true;
    },

    // Todo
    async updateMyProfilePicture() {
      return null;
    },

    async updateMyProfile(
      _: any,
      { data }: MutationUpdateMyProfileArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ): Promise<User> {
      // Validate data
      // Data validation
      try {
        validators.updateMyProfile.validate(data);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      // Check if the email exists on the database
      if (data.email) {
        const check = await helpers.verifyEmailExists(data.email, user!.id);
        if (check) {
          const message = "Email address exists in the database.";
          throw new ApolloError(message, "EMAIL_EXISTS");
        }
      }

      try {
        // @ts-ignore Important for the email check is done in the update
        await helpers.update(user.id, data);
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }

      // Save into the log
      createActivityLog(`User updated its profile`, user!.id);

      // Get user the returns it
      return resolversUtils._getUserWithInfo({ id: [user!.id] }, info);
    },

    async createUser(
      _: any,
      { data }: MutationCreateUserArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ): Promise<User> {
      try {
        validators.createUser.validate(data);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      // Check if the email exists on the database
      if (data.email) {
        const check = await helpers.verifyEmailExists(data.email);
        if (check) {
          const message = "Email address exists in the database.";
          throw new ApolloError(message, "EMAIL_EXISTS");
        }
      }

      // Check if the phoneNumber exists on the database
      if (data.phoneNumber) {
        data.phoneNumber = data.phoneNumber.replace(/\s/g, "");
        const check = await helpers.verifyPhoneNumber(data.phoneNumber);
        if (check) {
          const message = "Phone number exists in the database.";
          throw new ApolloError(message, "PHONE_NUMBER_EXISTS");
        }
      }

      try {
        const isActive = data.isActive !== false;
        const password =
          data.password || crypto.randomBytes(10).toString("hex");
        const newUser = await helpers.create({ ...data, password, isActive });
        const tab: createUserBusinessUnit[] = [];
        //Assigne User to business Units :

        // notify the new User

        // Save into the log
        createActivityLog(
          `New user created (${data.firstName} ${data.lastName} <${data.email}>)`,
          user!.id
        );
        // Get user the returns it
        return resolversUtils._getUserWithInfo({ id: [newUser.id] }, info);
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
    },

    async updateUser(
      _: any,
      { data }: MutationUpdateUserArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ): Promise<User> {
      try {
        validators.updateUser.validate(data);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      // Parse the ID
      const id = parseInt(data.id);
      let isArchived: boolean = false;
      // Check if the email exists on the database
      if (data.email) {
        const check = await helpers.verifyEmailExists(data.email, id);
        if (check) {
          isArchived = await helpers.verifyEmailArchived(data.email, id);
          if (!isArchived) {
            const message = "Email address exists in the database.";
            throw new ApolloError(message, "EMAIL_EXISTS");
          }
        }
      }

      try {
        const userData = {
          firstName: data.firstName,
          lastName: data.lastName,
          title: data.title,
          email: isArchived ? undefined : data.email || undefined,
          phoneNumber: data.phoneNumber,
          password: data.password || undefined,
          roleId: data.roleId ? parseInt(data.roleId) : undefined,
          isActive: data.isActive,
          language: data.language,
          direction: data.direction,
        };
        await helpers.update(id, userData);

        // handle user business unit relation :

        // Save into the log
        createActivityLog(`User updated (UUD: ${id})`, user!.id);
        // Get user the returns it
        return resolversUtils._getUserWithInfo({ id: [id] }, info);
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
    },

    async deleteUser(
      _: any,
      args: MutationDeleteUserArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ): Promise<User> {
      const id = parseInt(args.id);

      try {
        validators.id.validate(id);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      try {
        // Save into the log
        createActivityLog(`User removed (UUD: ${id})`, user!.id);
        // Get user the returns it
        const data = await resolversUtils.getUserForEmail(id.toString());
        const archivedEmail = data?.user?.email || null;
        await helpers.update(id, { email: null, archivedEmail });

        return data.user;
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
    },

    async toggleAdmin(
      _: any,
      args: MutationToggleAdminArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ): Promise<User> {
      // Parse the ID
      const id = parseInt(args.id);

      // Validate the id
      try {
        validators.id.validate(id);
      } catch (error) {
        // Log the error to catch hack or
        logger.info(error);
        // @ts-ignore
        throw new ApolloError(error.details.message, error.name);
      }

      try {
        const isAdmin = await helpers.toggleAdmin(id);
        // Save into the log
        let log = `User (UID: ${id}) `;
        if (isAdmin) log += `became an Admin`;
        else log += `is no longer an Admin`;
        createActivityLog(log, user!.id);
        // TODO add a notification email to user
        // Get user the returns it
        return resolversUtils._getUserWithInfo({ id: [id] }, info);
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
    },
    async setUserMode(
      _: any,
      { mode }: MutationSetUserMode,
      { user }: Context
    ): Promise<boolean> {
      const userId = user?.id;
      if (!userId) {
        const _error = "can t find user with that ID";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
      try {
        await helpers.setUserMode(userId, mode);
        return true;
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
    },
  },
};

export default resolvers;
