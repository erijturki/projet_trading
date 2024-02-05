import { defaultFieldResolver, GraphQLSchema } from "graphql";
import { getDirective, MapperKind, mapSchema } from "@graphql-tools/utils";
import { getIP } from "@exiry/utils/misc.utils";
import { gql } from "apollo-server-express";

export const directiveName = "ip";

export function typeDef() {
  return gql`
    """
    Injects the user IP into the Context
    """
    directive @ip on OBJECT | FIELD_DEFINITION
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
        const { resolve = defaultFieldResolver } = fieldConfig;
        fieldConfig.resolve = async function (source, args, context, info) {
          const ctx = renderCtx(context);
          return resolve(source, args, ctx, info);
        };
        return fieldConfig;
      }
    },
  });
}

async function renderCtx(context: any) {
  const { req } = context;
  return { ...context, ip: getIP(req) };
}
