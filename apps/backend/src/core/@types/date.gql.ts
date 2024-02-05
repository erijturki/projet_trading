import type { Maybe } from "./graphql";

/**
 * Date input for filters
 * Client has to send the operator to execute
 * (like IS_BETWEEN, see DateFilterInputOperator) and a date,
 * Note: If the operator is
 * - IS_BETWEEN the second date is required
 * - IS_SET or IS_NOT_SET, dates is not required
 */
export type DateFilterInput = {
  operator: DateFilterInputOperator;
  date_1?: Maybe<Date>;
  date_2?: Maybe<Date>;
};

/** Possible dates operators used by DateFilterInput */
export enum DateFilterInputOperator {
  IsEqualTo = "IS_EQUAL_TO",
  IsNotEqualTo = "IS_NOT_EQUAL_TO",
  IsAfter = "IS_AFTER",
  IsBefore = "IS_BEFORE",
  IsAfterOrEqualTo = "IS_AFTER_OR_EQUAL_TO",
  IsBeforeOrEqualTo = "IS_BEFORE_OR_EQUAL_TO",
  IsBetween = "IS_BETWEEN",
  IsSet = "IS_SET",
  IsNotSet = "IS_NOT_SET",
}
