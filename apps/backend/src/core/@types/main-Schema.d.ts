import type { Maybe, Scalars } from "./graphql";

export type Country = Node & {
  __typename?: "Country";
  id: Scalars["ID"];
  iso2?: Maybe<Scalars["String"]>;
  iso3?: Maybe<Scalars["String"]>;
  shortName: Scalars["String"];
  longName: Scalars["String"];
  numCode?: Maybe<Scalars["String"]>;
  callingCode?: Maybe<Scalars["String"]>;
  isUnMember?: Maybe<Scalars["Boolean"]>;
  ccTld?: Maybe<Scalars["String"]>;
};
