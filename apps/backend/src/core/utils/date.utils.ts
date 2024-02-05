import { lastDayOfWeek, startOfWeek } from "date-fns";

/**
 * Utils function to format date as YYYY-mm-dd
 * @param date a valid Date object
 * @returns string, formatted date
 */
export function formatDate(date: Date): string {
  if (!(date instanceof Date)) {
    throw new Error("Date input is not a valid Date object");
  }
  return [
    date.getFullYear(),
    ("0" + (date.getMonth() + 1)).slice(-2),
    ("0" + date.getDate()).slice(-2),
  ].join("-");
}

export function startEndWeekDate() {
  let curr = new Date();
  const monday = startOfWeek(curr, { weekStartsOn: 1 });
  const friday = lastDayOfWeek(curr, { weekStartsOn: 1 });
  return { monday, friday };
}
