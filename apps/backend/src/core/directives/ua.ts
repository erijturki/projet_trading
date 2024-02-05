import { gql } from "apollo-server-express";
import { GraphQLSchema, defaultFieldResolver } from "graphql";
import { getDirective, MapperKind, mapSchema } from "@graphql-tools/utils";
import useragent from "express-useragent";

export const directiveName = "ua";

export function typeDef() {
  return gql`
    """
    Injects the User Agent into the Context
    see [express-useragent](https://www.npmjs.com/package/express-useragent) for details
    """
    directive @ua on OBJECT | FIELD_DEFINITION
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
  const source = req.headers["user-agent"];
  const ua = useragent.parse(source) || null;
  return { ...context, ua };
}
