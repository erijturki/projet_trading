import { gql, useMutation } from "@apollo/client";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { Language } from "src/config/languages";
import MenuItem from "./MenuItem";

interface Props {
  language: Language;
}

const UPDATE_LANGUAGE = gql`
  mutation UpdateMyLanguage($language: Language) {
    updateMyProfile(data: { language: $language }) {
      id
      language
    }
  }
`;

const languages = {
  fr: "fr_FR",
  en: "en_US",
} as const;

export default function LanguageMenuItems({ language }: Props) {
  const { t, i18n } = useTranslation();
  const [update, { loading }] = useMutation(UPDATE_LANGUAGE);
  const router = useRouter();

  const onClick = () => {
    update({ variables: { language: languages[language] } })
      .then(() => {
        router.push(router.pathname, router.asPath, {
          locale: language,
        });
        i18n.changeLanguage(language);
      })
      .catch((error) => {
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      });
  };

  return (
    <MenuItem
      onClick={onClick}
      disabled={i18n.language === language || loading}
    >
      {t(`language:${language}`)}
    </MenuItem>
  );
}
