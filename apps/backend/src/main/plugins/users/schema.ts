import { gql } from "apollo-server-express";

const schema = gql`
  type User implements Node {
    id: ID!
    firstName: String
    lastName: String
    title: String
    email: String
    archivedEmail: String
    phoneNumber: String
    profileImage: String
    isAdmin: Boolean!
    isActive: Boolean!
    isEmailValid: Boolean!
    language: Language
    direction: LanguageDirection
    lastIp: String
    lastLogin: Date
    lastPasswordChange: Date
    mode: String!
    createdAt: Date
    updatedAt: Date
    roleId: ID
  }

  input UserSignUpInput {
    firstName: String!
    lastName: String!
    email: String!
    password: String!
    phoneNumber: String
  }

  input UserOwnProfileInput {
    firstName: String
    lastName: String
    email: String
    phoneNumber: String
    language: Language
    direction: LanguageDirection
  }

  input CreateUserInput {
    firstName: String!
    lastName: String!
    title: String
    email: String!
    phoneNumber: String
    password: String
    roleId: Int
    isActive: Boolean
    language: Language
    direction: LanguageDirection
  }

  input UserInput {
    id: ID!
    firstName: String
    lastName: String
    title: String
    email: String
    phoneNumber: String
    password: String
    roleId: ID
    isActive: Boolean
    language: Language
    direction: LanguageDirection
  }

  input UserFilters {
    id: [Int!]
    roleId: [Int!]
    isAdmin: Boolean
    isActive: Boolean
    language: [Language!]
    direction: [LanguageDirection!]
    lastLogin: DateFilterInput
    createdAt: DateFilterInput
    updatedAt: DateFilterInput
  }

  input UserOrderBy {
    id: Sort
    firstName: Sort
    lastName: Sort
    email: Sort
    phoneNumber: Sort
    roleId: Sort
    isAdmin: Sort
    isActive: Sort
    language: Sort
    direction: Sort
    lastLogin: Sort
    createdAt: Sort
    updatedAt: Sort
  }

  type LoginData {
    token: String
    user: User
  }

  """
  The Type of Identifier used to fetch a single resource. Default is ID.
  """
  enum UserIdType {
    """
    Identify the user the database.
    """
    ID
    """
    Identify the user by the email.
    """
    EMAIL
  }

  extend type Query {
    me: User @isAuthenticated
    user(id: ID!, idType: UserIdType = ID): User
      @hasAccess(slug: "users", scopes: ["view"])
    users(
      search: String
      filters: UserFilters
      pagination: PaginationOffset
      orderBy: UserOrderBy
    ): Nodes! @hasAccess(slug: "users", scopes: ["view"])
  }

  extend type Mutation {
    login(email: String!, password: String!): LoginData
    loginByCC(email: String!, password: String!): LoginData
    """
    Starting a new session based on the old one and requesting a new one
    """
    loginWithToken: LoginData @isAuthenticated
    signUp(data: UserSignUpInput!): User
    forgetPassword(email: String!): Boolean
    resetPassword(token: String!, newPassword: String!): Boolean
    updateMyPassword(oldPassword: String!, newPassword: String!): Boolean
      @isAuthenticated
    updateMyProfilePicture(file: String!): String @deprecated
    updateMyProfile(data: UserOwnProfileInput!): User @isAuthenticated
    setUserMode(mode: String!): Boolean @isAuthenticated
    createUser(data: CreateUserInput!): User
      @hasAccess(slug: "users", scopes: ["create"])
    updateUser(data: UserInput!): User
      @hasAccess(slug: "users", scopes: ["edit"])
    deleteUser(id: ID!): User @hasAccess(slug: "users", scopes: ["delete"])
    toggleAdmin(id: ID!): User @hasAccess(slug: "access", scopes: ["edit"])
  }
`;

export default schema;
