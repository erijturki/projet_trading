import useAdminMenu from "@app/components/Admin/useAdminMenu";
import MenuItem from "@app/components/UserMenu/MenuItem";
import { Avatar, Button, Menu, Text } from "@mantine/core";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { useAuthContext } from "src/context/AuthContext";

export default function UserProfile() {
  const menu = [{ href: "/my/profile", slug: "my_profile" }];
  const { t } = useTranslation();

  const adminMenu = useAdminMenu();
  const { user, loading, logout } = useAuthContext();

  if (loading)
    return (
      <div className="flex h-[35px] justify-center items-center rounded-sm bg-opacity-20">
        ...
      </div>
    );

  if (!user) {
    return null;
  }

  const fullName = user ? `${user.firstName} ${user.lastName}` : "";

  if (adminMenu.length > 0) {
    menu.push({ href: "/admin", slug: "administration" });
  }

  return (
    <Menu>
      <Menu.Target aria-label={t("navigation:users_menu")}>
        <Button
          className="w-full"
          color="gray"
          variant="light"
          leftIcon={
            <Avatar
              src={user.profileImage}
              alt={fullName}
              size={30}
              className="rounded-full"
            />
          }
          classNames={{
            label: "flex-col items-start",
          }}
        >
          <Text className="-mb-1">{fullName}</Text>
          <Text size="xs" color="dimmed">
            {user?.role?.name}
          </Text>
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        {menu.map((item, key) => (
          <Link href={item.href} key={key}>
            <MenuItem key={key}>{t(`navigation:${item.slug}`)}</MenuItem>
          </Link>
        ))}

        <Menu.Divider />
        <MenuItem onClick={() => logout()}>{t("navigation:log_out")}</MenuItem>
      </Menu.Dropdown>
    </Menu>
  );
}
