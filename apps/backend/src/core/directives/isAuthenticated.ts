import type { Context, UserContext } from "@exiry/core/@types/context";
import { decode } from "@exiry/utils/jwt.utils";
import { MapperKind, getDirective, mapSchema } from "@graphql-tools/utils";
import { User } from "@main/plugins/users/models";
import { ApolloError, gql } from "apollo-server-express";
import { GraphQLSchema, defaultFieldResolver } from "graphql";

export const directiveName = "isAuthenticated";

export function typeDef() {
  return gql`
    directive @isAuthenticated on OBJECT | FIELD_DEFINITION | INPUT_FIELD_DEFINITION
  `;
}

export function transformer(schema: GraphQLSchema) {
  const typeDirectiveArgumentMaps: Record<string, any> = {};
  return mapSchema(schema, {
    [MapperKind.TYPE]: (type) => {
      const authDirective = getDirective(schema, type, directiveName)?.[0];
      if (authDirective) {
        typeDirectiveArgumentMaps[type.name] = authDirective;
      }
      return undefined;
    },
    [MapperKind.OBJECT_FIELD]: (fieldConfig, _fieldName, typeName) => {
      const authDirective =
        getDirective(schema, fieldConfig, directiveName)?.[0] ??
        typeDirectiveArgumentMaps[typeName];
      if (authDirective) {
        const { resolve = defaultFieldResolver } = fieldConfig;
        fieldConfig.resolve = async function (source, args, context, info) {
          const ctx = await renderCtx(context);
          return resolve(source, args, ctx, info);
        };
        return fieldConfig;
      }
    },
  });
}

export interface ContextWithUser extends Context {
  user: UserContext;
}

export async function renderCtx<T extends Context>(
  context: T
): Promise<ContextWithUser> {
  const _user = await decode(context.req.headers.authorization);
  if (!_user) {
    const error = "You are not authenticated.";
    throw new ApolloError(error, "UNAUTHENTICATED");
  }
  const user = await User.findOne({
    attributes: [
      "id",
      "isActive",
      "email",
      "firstName",
      "lastName",
      "roleId",
      "isAdmin",
    ],
    where: { id: _user.id },
  });
  if (!user) {
    const error = "User is not found in our Database.";
    throw new ApolloError(error, "UNAUTHENTICATED");
  }
  if (!user.isActive) {
    const error = "User is disabled.";
    throw new ApolloError(error, "USER_DISABLED");
  }
  return {
    ...context,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.firstName + " " + user.lastName,
      roleId: user.roleId,
      isAdmin: user.isAdmin,
    },
  };
}
