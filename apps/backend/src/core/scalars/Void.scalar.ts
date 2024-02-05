import { GraphQLScalarType } from "graphql";

export const Void = new GraphQLScalarType({
  name: "Void",
  description: "Void custom scalar",
  serialize() {
    return null;
  },
  parseValue() {
    return null;
  },
  parseLiteral(ast) {
    return null;
  },
});
