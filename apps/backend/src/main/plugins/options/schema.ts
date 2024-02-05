import { gql } from "apollo-server-express";

const schema = gql`
  type Option {
    name: ID!
    value: String
  }

  type PublicOption {
    allowedUploadTypes: String
    defaultLanguage: Language
  }

  input OptionInput {
    name: ID!
    value: String
  }

  extend type Query {
    options: [Option!]! @hasAccess(slug: "options", scopes: ["view"])
    logoOptions: [Option!]! @hasAccess(slug: "options", scopes: ["view"])
    publicOptions: PublicOption!
  }

  extend type Mutation {
    updateOptions(data: [OptionInput!]!): [Option]!
      @hasAccess(slug: "options", scopes: ["edit"])
  }
`;

export default schema;
