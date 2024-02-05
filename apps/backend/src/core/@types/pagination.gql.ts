import type { Maybe, Scalars } from "./graphql";

/**
 * Pagination union can use Offset or Cursor based pagination
 */
export type Pagination = PaginationOffset | PaginationCursor;

/**
 * Offset based pagination,
 * client can request a batch of data with offset and limit
 * perfect for page-number based pagination and low data count
 */
export type PaginationOffset = {
  offset?: Maybe<Scalars["Int"]>;
  limit: Scalars["Int"];
};

/**
 * Cursor based pagination,
 * client can request a batch of data before or after a cursor
 */
export type PaginationCursor = {
  limit?: Maybe<Scalars["Int"]>;
  after?: Maybe<Scalars["String"]>;
  before?: Maybe<Scalars["String"]>;
};

/** Sorting item can be ASC or DESC */
export enum Sort {
  Asc = "ASC",
  Desc = "DESC",
}
