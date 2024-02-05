import { t } from "i18next";

export const minLength = (minLength = 20) => {
  return (value: string) => {
    if (!value || value.length < 2) return t("required_input");
    if (value.length < minLength) return t("required_input", { minLength });
    return null;
  };
};

export const required = (value: string) =>
  !value || value.length < 1 ? t("required_input") : null;
