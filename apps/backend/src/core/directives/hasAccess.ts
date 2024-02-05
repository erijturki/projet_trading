import type { Context, UserContext } from "@exiry/core/@types/context";
import { MapperKind, getDirective, mapSchema } from "@graphql-tools/utils";
import { hasAccess } from "@main/plugins/accesses/helpers";
import { ApolloError, gql } from "apollo-server-express";
import { GraphQLSchema, defaultFieldResolver } from "graphql";
import { renderCtx as checkAndGetUser } from "./isAuthenticated";

interface HasAccessArgs {
  slug: string;
  scopes: string[];
  all?: boolean;
}

export const directiveName = "hasAccess";

export function typeDef() {
  return gql`
    directive @hasAccess(
      slug: String!
      scopes: [String!]!
      all: Boolean
    ) on OBJECT | FIELD_DEFINITION | INPUT_FIELD_DEFINITION
  `;
}

export function transformer(schema: GraphQLSchema) {
  const typeDirectiveArgumentMaps: Record<string, any> = {};
  return mapSchema(schema, {
    [MapperKind.TYPE]: (type) => {
      const directive = getDirective(schema, type, directiveName)?.[0];
      if (directive) {
        typeDirectiveArgumentMaps[type.name] = directive;
      }
      return undefined;
    },
    [MapperKind.OBJECT_FIELD]: (fieldConfig, _fieldName, typeName) => {
      const directive =
        getDirective(schema, fieldConfig, directiveName)?.[0] ??
        typeDirectiveArgumentMaps[typeName];
      if (directive) {
        const { slug, scopes, all } = directive;
        const { resolve = defaultFieldResolver } = fieldConfig;
        fieldConfig.resolve = async function (source, args, context, info) {
          const ctx = await renderCtx(context, { slug, scopes, all });
          return resolve(source, args, ctx, info);
        };
        return fieldConfig;
      }
    },
  });
}

export interface ContextWithAccess extends Context {
  user: UserContext;
  scopes: string[];
}

async function renderCtx(context: any, args: HasAccessArgs) {
  // Check user and access
  const { user } = await checkAndGetUser(context);
  if (user.isAdmin) {
    return { ...context, user, scopes: args.scopes };
  }
  if (args.scopes.length === 0) {
    const error = `Schema is not configured correctly.`;
    throw new ApolloError(error, "NOT_AUTHORIZED");
  }

  const scopes = await hasAccess({
    ...args,
    roleId: user.roleId,
  });

  if (scopes.length > 0) {
    return { ...context, user, scopes };
  }

  const error = "You are not authorized for this resource.";
  throw new ApolloError(error, "NOT_AUTHORIZED");
}
