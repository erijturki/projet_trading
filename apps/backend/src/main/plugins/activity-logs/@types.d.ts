import type { DateFilterInput } from "@exiry/core/@types/date.gql";
import type { Scalars, Maybe } from "@exiry/core/@types/graphql";
import type { PaginationOffset, Sort } from "@exiry/core/@types/pagination.gql";
import type { User } from "@main/plugins/users/@types";

export type ActivityLogOrderBy = {
  id?: Maybe<Sort>;
  description?: Maybe<Sort>;
  userId?: Maybe<Sort>;
  userName?: Maybe<Sort>;
  createdAt?: Maybe<Sort>;
};

export type ActivityLog = {
  __typename?: "ActivityLog";
  id?: Maybe<Scalars["ID"]>;
  description?: Maybe<Scalars["String"]>;
  user?: Maybe<User>;
  userName?: Maybe<Scalars["String"]>;
  userEmail?: Maybe<Scalars["String"]>;
  createdAt?: Maybe<Scalars["String"]>;
};

export type QueryActivityLogsArgs = {
  search?: Maybe<Scalars["String"]>;
  pagination?: Maybe<PaginationOffset>;
  orderBy?: Maybe<ActivityLogOrderBy>;
  date?: Maybe<DateFilterInput>;
};
