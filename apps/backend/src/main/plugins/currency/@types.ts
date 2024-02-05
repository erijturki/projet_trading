import { Maybe, Scalars } from "@exiry/core/@types/graphql";

export type Currency = {
  __typename?: "Currency";
  id: Scalars["ID"];
  name: Scalars["String"];
  symbol?: Maybe<Scalars["String"]>;
  decimals: Scalars["Int"];
};

export type CreateCurrencyInput = {
  name: Scalars["String"];
  symbol?: Scalars["String"];
  decimals: Scalars["Int"];
};

export type UpdateCurrencyInput = {
  name?: Maybe<Scalars["String"]>;
  symbol?: Maybe<Scalars["String"]>;
  decimals?: Maybe<Scalars["Int"]>;
};

export type Query = {
  __typename?: "Query";
  currencies?: Maybe<Array<Currency>>;
  currency: Currency;
};
export type QueryCurrenciesArgs = {
  search: Scalars["String"];
};

export type QueryCurrencyArgs = {
  id: Scalars["ID"];
};

export type Mutation = {
  __typename?: "Mutation";
  createCurrency: Currency;
  updateCurrency: Currency;
  deleteCurrency: Currency;
};

export type MutationCreateCurrencyArgs = {
  input: CreateCurrencyInput;
};

export type MutationUpdateCurrencyArgs = {
  id: Scalars["ID"];
  input: UpdateCurrencyInput;
};

export type MutationDeleteCurrencyArgs = {
  id: Scalars["ID"];
};
