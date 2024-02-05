import { Menu } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { languages } from "src/config/languages";
import LanguageMenuItems from "./LanguageMenuItems";

export default function UserMenuButton() {
  const { t } = useTranslation();

  return (
    <Menu>
      <Menu.Target aria-label={t("navigation:users_menu")}>
        <div className="flex  justify-center items-center bg-[#e8f8f7] hover:bg-accent text-accent hover:text-black/80 hover:cursor-pointer transition-colors focus:outline-none">
          <Menu.Item>{t(`navigation:language`)}</Menu.Item>
        </div>
      </Menu.Target>
      <Menu.Dropdown>
        {languages.map((language) => (
          <LanguageMenuItems language={language} key={language} />
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
