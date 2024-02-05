export type Nullable<T> = { [K in keyof T]: T[K] | null };

export const dateFilterOperator = [
  "IS_EQUAL_TO",
  "IS_NOT_EQUAL_TO",
  "IS_AFTER",
  "IS_BEFORE",
  "IS_AFTER_OR_EQUAL_TO",
  "IS_BEFORE_OR_EQUAL_TO",
  "IS_BETWEEN",
  "IS_SET",
  "IS_NOT_SET",
] as const;

export type DateFilterOperator = (typeof dateFilterOperator)[number];

export type DateFilterInput = {
  date_1?: Date | string | undefined;
  date_2?: Date | string | undefined;
  operator: DateFilterOperator;
};

export const comparisonFilterOperator = [
  "EQUAL_TO",
  "GREATER_THAN",
  "LESS_THAN",
  "GREATER_THAN_OR_EQUAL_TO",
  "LESS_THAN_OR_EQUAL_TO",
] as const;

export type ComparisonFilterOperator =
  (typeof comparisonFilterOperator)[number];

export type ComparisonFilterInput = {
  operator: ComparisonFilterOperator;
  total: number;
};
