import { isDate } from "date-fns";
import { i18n } from "next-i18next";
import { z } from "zod";

/**
 * @deprecated use Zod
 */
export const minLength = (minLength = 20) => {
  return (value: string) => {
    if (!value || value.length < 2) return i18n.t("required_input");
    if (value.length < minLength)
      return i18n.t("required_input", { minLength });
    return null;
  };
};

/**
 * @deprecated use Zod
 */
export const required = (value: string | Date) => {
  if (value instanceof Date) {
    if (!value || !isDate(value)) return i18n.t("required_input");
    return null;
  }
  return !value || value.length < 1 ? i18n.t("required_input") : null;
};

export const isRequired = z
  .string()
  .min(1, { message: i18n?.t("required_input") });

export const password = (isRequired: boolean) => {
  const v = z
    .string()
    .min(8, { message: i18n.t("min_length", { count: 8 }) })
    .max(100, { message: i18n.t("max_length", { count: 8 }) })
    .regex(/^(?=.*?[a-z])(?=.*?\d).*$/, { message: i18n.t("password_format") });

  if (isRequired === false) {
    return z.union([v, z.string().max(0)]);
  }

  return v;
};

export const phoneNumber = (isRequired: boolean) => {
  const v = z
    .string()
    .regex(/^\+?\d{8,}$/, { message: i18n.t("invalid_phone") });

  if (isRequired === false) {
    return z.union([v, z.string().max(0)]);
  }

  return v;
};
