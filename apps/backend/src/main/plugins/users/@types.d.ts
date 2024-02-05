import type { DateFilterInput } from "@exiry/core/@types/date.gql";
import type { Maybe, Scalars } from "@exiry/core/@types/graphql";
import type {
  Language,
  LanguageDirection,
} from "@exiry/core/@types/languages.gql";
import type { PaginationOffset, Sort } from "@exiry/core/@types/pagination.gql";

/** The Type of Identifier used to fetch a single resource. Default is ID. */
export enum UserIdType {
  /** Identify the user the database. */
  Id = "ID",
  /** Identify the user by the email. */
  Email = "EMAIL",
}

export type UserFilters = {
  id?: Maybe<Array<Scalars["Int"]>>;
  email?: Maybe<Array<Scalars["String"]>>;
  archivedEmail?: Maybe<Scalars["String"]>;
  roleId?: Maybe<Array<Scalars["Int"]>>;
  isAdmin?: Maybe<Scalars["Boolean"]>;
  isActive?: Maybe<Scalars["Boolean"]>;
  language?: Maybe<Array<Language>>;
  direction?: Maybe<Array<LanguageDirection>>;
  lastLogin?: Maybe<DateFilterInput>;
  createdAt?: Maybe<DateFilterInput>;
  updatedAt?: Maybe<DateFilterInput>;
};

export type UserOrderBy = {
  id?: Maybe<Sort>;
  email?: Maybe<Sort>;
  roleId?: Maybe<Sort>;
  isAdmin?: Maybe<Sort>;
  isActive?: Maybe<Sort>;
  language?: Maybe<Sort>;
  direction?: Maybe<Sort>;
  lastLogin?: Maybe<Sort>;
  createdAt?: Maybe<Sort>;
  updatedAt?: Maybe<Sort>;
};

export interface User {
  [arg: string]: any;
}

export type UserSignUpInput = {
  firstName: Scalars["String"];
  lastName: Scalars["String"];
  email: Scalars["String"];
  password: Scalars["String"];
  phoneNumber?: Maybe<Scalars["String"]>;
};

export type UserOwnProfileInput = {
  firstName?: Maybe<Scalars["String"]>;
  lastName?: Maybe<Scalars["String"]>;
  email?: Maybe<Scalars["String"]>;
  phoneNumber?: Maybe<Scalars["String"]>;
  language?: Maybe<Scalars["String"]>;
  direction?: Maybe<Scalars["String"]>;
};

export type CreateUserInput = {
  firstName: Scalars["String"];
  lastName: Scalars["String"];
  title?: Maybe<Scalars["String"]>;
  email: Scalars["String"];
  phoneNumber?: Maybe<Scalars["String"]>;
  password?: Maybe<Scalars["String"]>;
  roleId?: Maybe<Scalars["Int"]>;
  isActive?: Maybe<Scalars["Boolean"]>;
  language?: Maybe<Language>;
  direction?: Maybe<LanguageDirection>;
  businessUnitsIds?: Maybe<Array<Scalars["String"]>>;
};

export type UserInput = {
  id: Scalars["ID"];
  firstName?: Maybe<Scalars["String"]>;
  lastName?: Maybe<Scalars["String"]>;
  title?: Maybe<Scalars["String"]>;
  email?: Maybe<Scalars["String"]>;
  phoneNumber?: Maybe<Scalars["String"]>;
  password?: Maybe<Scalars["String"]>;
  roleId?: Maybe<Scalars["ID"]>;
  isActive?: Maybe<Scalars["Boolean"]>;
  language?: Maybe<Language>;
  direction?: Maybe<LanguageDirection>;
  businessUnitsIds?: Maybe<Array<Scalars["String"]>>;
};

export type QueryUserArgs = {
  id: Scalars["ID"];
  idType?: Maybe<UserIdType>;
};

export interface QueryUsersArgs {
  search?: Maybe<Scalars["String"]>;
  filters?: Maybe<UserFilters>;
  pagination?: Maybe<PaginationOffset>;
  orderBy?: Maybe<UserOrderBy>;
}

export interface MutationLoginArgs {
  email: Scalars["String"];
  password: Scalars["String"];
}

export interface MutationLoginByCCArgs {
  email: Scalars["String"];
  password: Scalars["String"];
}

export interface MutationSignUpArgs {
  data: UserSignUpInput;
}

export interface MutationForgetPasswordArgs {
  email: Scalars["String"];
}

export type MutationResetPasswordArgs = {
  token: Scalars["String"];
  newPassword: Scalars["String"];
};

export type MutationUpdateMyPasswordArgs = {
  oldPassword: Scalars["String"];
  newPassword: Scalars["String"];
};

export type MutationUpdateMyProfilePictureArgs = {
  // file: Scalars["Upload"];
};

export type MutationUpdateMyProfileArgs = {
  data: UserOwnProfileInput;
};

export type MutationCreateUserArgs = {
  data: CreateUserInput;
};

export type MutationUpdateUserArgs = {
  data: UserInput;
};

export type MutationDeleteUserArgs = {
  id: Scalars["ID"];
};
export type MutationSetUserMode = {
  mode: Scalars["String"];
};

export type MutationToggleAdminArgs = {
  id: Scalars["ID"];
};
