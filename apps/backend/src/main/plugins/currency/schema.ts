import { gql } from "apollo-server-express";

// Define our schema using the GraphQL schema language
const schema = gql`
  type Currency {
    id: ID!
    name: String!
    symbol: String!
    decimals: Int!
    isBlocked: Boolean!
  }

  input CreateCurrencyInput {
    name: String!
    symbol: String!
    decimals: Int!
  }

  input UpdateCurrencyInput {
    name: String
    symbol: String
    decimals: Int
  }

  type CurrencyExchange {
    id: ID!
    value: Float!
    name: String!
  }
  input CurrencyExchangeRateInput {
    id: String
    value: Float
  }
  extend type Query {
    currencies(search: String): [Currency!] @isAuthenticated
    currency(id: ID!): Currency! @isAuthenticated
    nonBlockedCurrencies(search: String): [Currency!] @isAuthenticated
    currenciesExchangeValues: [CurrencyExchange!]!
      @hasAccess(slug: "currency", scopes: ["view"])
  }

  extend type Mutation {
    createCurrency(input: CreateCurrencyInput!): Currency!
      @hasAccess(slug: "currency", scopes: ["create"])
    updateCurrency(id: ID!, input: UpdateCurrencyInput!): Currency!
      @hasAccess(slug: "currency", scopes: ["edit"])
    updateCurrenciesExchangeRates(data: [CurrencyExchangeRateInput]): Boolean
      @hasAccess(slug: "currency", scopes: ["edit"])
    deleteCurrency(id: ID!): Currency!
      @hasAccess(slug: "currency", scopes: ["delete"])
    toggleCurrencyBlocked(id: ID!): Currency
      @hasAccess(slug: "currency", scopes: ["edit"])
  }
`;

export default schema;
