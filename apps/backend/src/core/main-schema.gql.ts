import { gql } from "apollo-server-express";

// Handel different Apollo Schemas and Resolvers
const schema = gql`
  """
  Date - Tekru custom scalar
  Convert outgoing Date to integer for JSON
  Convert incoming integer to javascript object Date
  """
  scalar Date
  scalar DateOnly
  scalar Void
  """
  A field whose value conforms to the standard internet email address format as specified in RFC822: https://www.w3.org/Protocols/rfc822/.
  """
  scalar EmailAddress
  """
  A field whose value conforms to the standard URL format as specified in RFC3986: https://www.ietf.org/rfc/rfc3986.txt.
  """
  scalar URL

  """
  Date input for filters
  Client has to send the operator to execute
  (like IS_BETWEEN, see DateFilterInputOperator) and a date,
  Note: If the operator is
  - IS_BETWEEN the second date is required
  - IS_SET or IS_NOT_SET, dates is not required
  """
  input DateFilterInput {
    operator: DateFilterInputOperator!
    date_1: Date
    date_2: Date
  }

  """
  Possible dates operators used by DateFilterInput
  """
  enum DateFilterInputOperator {
    IS_EQUAL_TO
    IS_NOT_EQUAL_TO
    IS_AFTER
    IS_BEFORE
    IS_AFTER_OR_EQUAL_TO
    IS_BEFORE_OR_EQUAL_TO
    IS_BETWEEN
    IS_SET
    IS_NOT_SET
  }

  enum Language {
    fr_FR
    en_US
  }

  enum LanguageDirection {
    LTR
    RTL
  }

  """
  Offset based pagination,
  client can request a batch of data with offset and limit
  perfect for page-number based pagination and low data count
  """
  input PaginationOffset {
    offset: Int
    limit: Int!
  }

  """
  Cursor based pagination,
  client can request a batch of data before or after a cursor
  """
  input PaginationCursor {
    limit: Int
    after: String
    before: String
  }

  """
  Sorting item can be ASC or DESC
  """
  enum Sort {
    ASC
    DESC
  }

  """
  Range input (int)
  """
  input RangeInt {
    from: Int!
    to: Int!
  }

  """
  Range input (float)
  """
  input RangeFloat {
    from: Float!
    to: Float!
  }

  type Nodes {
    totalCount: Int!
    nodes: [Node!]
  }

  interface Node {
    id: ID!
  }

  type Query {
    root: String
  }
  type Mutation {
    root: String
  }
  type Subscription {
    root: String
  }
  type Country implements Node {
    id: ID!
    iso2: String
    iso3: String
    shortName: String!
    longName: String!
    numCode: String
    callingCode: String
    isUnMember: Boolean
    ccTld: String
  }
`;

export default schema;
