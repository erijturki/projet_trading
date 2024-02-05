import { useTranslation } from "next-i18next";

type RawDate = Date | string | number;

export type DateFormatterFunction = (date: RawDate) => string;

export default function useDateFormatter() {
  const { i18n } = useTranslation();
  return (date: RawDate) => formatter(date, i18n.language);
}

export function formatter(date: RawDate, language: string) {
  let dateFormatted: Date;
  if (isValidDate(date)) {
    dateFormatted = new Date(date);
  } else if (typeof date === "string") {
    dateFormatted = new Date(parseInt(date));
  } else if (typeof date === "number") {
    dateFormatted = new Date(date);
  } else return null;

  if (dateFormatted.toString() === "Invalid Date") return null;

  const formatted = new Intl.DateTimeFormat(language).format(dateFormatted);
  return formatted;
}

function isValidDate(v: unknown) {
  if (!v) return false;
  if (typeof v !== "string" && typeof v !== "number") return false;
  return new Date(v).toString() !== "Invalid Date";
}
