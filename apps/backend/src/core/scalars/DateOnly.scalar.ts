import { GraphQLScalarType, Kind } from "graphql";

export const DateOnlyScalar = new GraphQLScalarType({
  name: "DateOnly",
  description: "DateOnly custom scalar type",
  serialize(value) {
    //TODO fix this in case of Date only
    return value; // Convert outgoing Date to integer for JSON
  },
  parseValue(value) {
    return new Date(value); // Convert incoming integer to Date
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.INT) {
      return new Date(parseInt(ast.value, 10)); // Convert hard-coded AST string to integer and then to Date
    }
    return null; // Invalid hard-coded value (not an integer)
  },
});
