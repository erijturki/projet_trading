import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { Language } from "src/config/languages";
import MenuItem from "./MenuItem";

interface Props {
  language: Language;
}

export default function LanguageMenuItems({ language }: Props) {
  const { t, i18n } = useTranslation();

  const router = useRouter();

  const onClick = () => {
    router.push(router.pathname, router.asPath, {
      locale: language,
    });
    i18n.changeLanguage(language);
  };

  return (
    <MenuItem onClick={onClick} disabled={i18n.language === language}>
      {t(`language:${language}`)}
    </MenuItem>
  );
}
