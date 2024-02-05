import type { Maybe, Scalars } from "@exiry/core/@types/graphql";

export type Option = {
  __typename?: "Option";
  name: Scalars["ID"];
  value?: Maybe<Scalars["String"]>;
};
export type PublicOption = {
  __typename?: "PublicOption";
  allowedUploadTypes?: Maybe<Scalars["String"]>;
  defaultLanguage?: Maybe<Scalars["String"]>;
};
export type OptionInput = {
  name: Scalars["ID"];
  value?: Maybe<Scalars["String"]>;
};

export type MutationUpdateOptionsArgs = {
  data: Array<OptionInput>;
};
