import type { Context } from "@exiry/core/@types/context";
import { getGlobalVariables } from "@exiry/core/libraries/email.lib";
import { handleExceptionApollo } from "@exiry/core/utils/error.helper";
import { requestedFields } from "@exiry/core/utils/graphql.utils";
import { GraphQLResolveInfo } from "graphql";
import { createActivityLog } from "../activity-logs/helpers";
import * as helpers from "./helpers";
import type {
  MutationEmailTemplateContentArgs,
  MutationToggleEmailTemplateStatusArgs,
  QueryEmailTemplateArgs,
  QueryEmailTemplatesArgs,
} from "./schema.types";

const resolvers = {
  Query: {
    async emailTemplates(
      _: any,
      args: QueryEmailTemplatesArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      const categoryId = parseInt(args.categoryId || "") || undefined;
      return helpers.getTemplates({ categoryId, attributes });
    },
    async emailTemplate(
      _: any,
      args: QueryEmailTemplateArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      const id = parseInt(args.id || "");
      return helpers.getTemplate({ id, attributes });
    },
    async emailTemplatesCategories(
      _: any,
      _args: QueryEmailTemplateArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      return helpers.getCategories(attributes);
    },
    async emailTemplateGlobalVariables() {
      return getGlobalVariables(true);
    },
  },
  Mutation: {
    async toggleEmailTemplateStatus(
      _: any,
      args: MutationToggleEmailTemplateStatusArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      const slug = args.templateSlug || "";

      let isActive: boolean;
      try {
        isActive = await helpers.toggleEmailTemplateStatus(slug);
      } catch (error) {
        const message = "Server is having issues processing the request.";
        handleExceptionApollo(error, message);
      }

      // Save into the log
      let log = `Template (slug: ${slug}) is `;
      if (isActive) log += `activated`;
      else log += `deactivated`;
      createActivityLog(log, user!.id);
      // Get user the returns it
      return helpers.getTemplate({ id: 0, slug, attributes });
    },
    async emailTemplateContent(
      _: any,
      { data }: MutationEmailTemplateContentArgs,
      { user }: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);

      try {
        await helpers.handleContent(data);
      } catch (error) {
        const message = "Server is having issues processing the request.";
        handleExceptionApollo(error, message);
      }

      // Save into the log
      const log = `Template content (TemplateId: ${data.emailTemplateSlug} in ${data.language}) is updated`;
      createActivityLog(log, user!.id);
      // Get user the returns it
      const template = await helpers.getTemplate({
        id: 0,
        slug: data.emailTemplateSlug,
        attributes: {
          fields: new Set(["id"]),
          children: { contents: attributes },
        },
      });
      return template?.contents?.find(
        (content) => content.language === data.language
      );
    },
  },
};

export default resolvers;
