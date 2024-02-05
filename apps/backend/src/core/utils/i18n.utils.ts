import i18n from "i18n";
import path from "path";

// TODO detect the local language depending of the user header
i18n.configure({
  locales: ["fr_FR"],
  defaultLocale: "fr_FR",
  directory: path.join(__dirname, "../../../assets/i18n"),
});

export default i18n;
