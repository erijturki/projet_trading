import { ActionIcon, Avatar, Menu } from "@mantine/core";
import { IconUser } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useRouter } from "next/router";
import { MdPerson } from "react-icons/md";
import { languages } from "src/config/languages";
import { useAuthContext } from "../../context/AuthContext";
import LanguageMenuItems from "./LanguageMenuItems";
import MenuItem from "./MenuItem";

const menu = [
  { href: "/my/profile", slug: "my_profile" },
  { href: "/admin", slug: "Administration" },
];

export default function UserMenuButton() {
  const { t } = useTranslation();
  const router = useRouter();
  const { user, loading, logout } = useAuthContext();

  if (!loading && !user) {
    return (
      <ActionIcon
        onClick={() => router.push("/auth/login")}
        color="green"
        variant="light"
        size="lg"
        radius="xl"
      >
        <MdPerson size="1.4rem" aria-hidden="true" />
      </ActionIcon>
    );
  }

  const fullName = user ? `${user.firstName} ${user.lastName}` : "";

  return (
    <Menu>
      <Menu.Target aria-label={t("navigation:users_menu")}>
        <ActionIcon
          loading={loading}
          color="green"
          variant="light"
          size="lg"
          radius="xl"
        >
          {user?.profileImage ? (
            <Avatar
              src={user.profileImage}
              alt={fullName}
              size={32}
              className="rounded-full"
            />
          ) : (
            <IconUser />
          )}
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        {menu.map((item, key) => (
          <Link href={item.href} key={key}>
            <MenuItem key={key}>{t(`navigation:${item.slug}`)}</MenuItem>
          </Link>
        ))}

        <Menu
          position="left-start"
          withArrow
          arrowPosition="center"
          trigger="hover"
        >
          <Menu.Target>
            <div>
              <Menu.Item>{t(`navigation:language`)}</Menu.Item>
            </div>
          </Menu.Target>
          <Menu.Dropdown>
            {languages.map((language) => (
              <LanguageMenuItems language={language} key={language} />
            ))}
          </Menu.Dropdown>
        </Menu>
        <Menu.Divider />
        <MenuItem onClick={() => logout()}>{t("navigation:log_out")}</MenuItem>
      </Menu.Dropdown>
    </Menu>
  );
}
