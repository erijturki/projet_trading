export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> &
  { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> &
  { [SubKey in K]: Maybe<T[SubKey]> };

export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  Date: Date | string;
  Void: null;
  Email: string;
  URL: string;
};

export type Nodes<T> = {
  __typename?: "Nodes";
  totalCount: Scalars["Int"];
  nodes: Array<Node & T>;
};

export interface Node {
  id?: Scalars["ID"] | Scalars["Int"];
}
