import { useTranslation } from "next-i18next";

export function useOptionLabel() {
  const { t } = useTranslation("options");
  return (label: string) => ({
    label: t(`i.${label}`),
    description: t([`i.${label}_desc`, ""]),
    placeholder: t([`i.${label}_placeholder`, ""]),
  });
}
