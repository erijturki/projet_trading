import { gql } from "apollo-server-express";

// Define our schema using the GraphQL schema language
const schema = gql`
  type ActivityLog implements Node {
    id: ID!
    description: String
    author: User
    userName: String
    userEmail: String
    createdAt: String
  }

  input ActivityLogOrderBy {
    id: Sort
    description: Sort
    userId: Sort
    userName: Sort
    createdAt: Sort
  }

  extend type Query {
    activityLogs(
      search: String
      pagination: PaginationOffset
      orderBy: ActivityLogOrderBy
      date: DateFilterInput
    ): Nodes! @hasAccess(slug: "activity-log", scopes: ["view"])
  }
`;

export default schema;
