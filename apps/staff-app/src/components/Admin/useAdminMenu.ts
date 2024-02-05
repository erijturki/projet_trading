import useAccess from "@exiry/hooks/useAccess";
import { useTranslation } from "next-i18next";
import { BsBookmarks } from "react-icons/bs";
import { FaUsersCog } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { IconType } from "react-icons/lib";
import { RiMailSettingsLine, RiMoneyDollarCircleLine } from "react-icons/ri";
import { RxAccessibility } from "react-icons/rx";

interface MenuCategory {
  id: string;
  title: string;
  elements: MenuItem[];
}

interface MenuItem {
  id: string;
  title: string;
  auth: string;
  icon: IconType;
  url: string;
}

export default function useAdminMenu() {
  const { checkAccess } = useAccess();
  const { t } = useTranslation("navigation");
  const data: MenuCategory[] = [];
  const row_data = [
    {
      id: "third-party-modules-modules",
      title: t("third_party_modules"),
      elements: [
        {
          id: "admin-third-party-modules-activity-logs",
          title: t("activity_log"),
          auth: "activity-log",
          icon: BsBookmarks,
          url: "/admin/activity-log",
        },
      ],
    },
    {
      id: "users-access",
      title: t("users_accesses"),
      elements: [
        {
          id: "admin-users-access-users-manager",
          title: t("user_management"),
          auth: "users",
          icon: FaUsersCog,
          url: "/admin/user-management",
        },
        {
          id: "admin-users-access-accesses",
          title: t("permission_management"),
          auth: "permissions",
          icon: RxAccessibility,
          url: "/admin/accesses-management",
        },
      ],
    },
    {
      id: "general-settings",
      title: t("settings"),
      elements: [
        {
          id: "admin-general-settings-options",
          title: t("config"),
          auth: "options",
          icon: IoMdSettings,
          url: "/admin/options",
        },
        {
          id: "admin-general-email-templates",
          title: t("email_manager"),
          auth: "email-templates",
          icon: RiMailSettingsLine,
          url: "/admin/email-templates",
        },
      ],
    },
    {
      id: "finance",
      title: t("finance"),
      elements: [
        {
          id: "admin-finance-currency",
          title: t("currency"),
          auth: "currency",
          icon: RiMoneyDollarCircleLine,
          url: "/admin/currency",
        },
      ],
    },
  ] as MenuCategory[];

  // Verify for the Permission
  for (const category of row_data) {
    if (category.elements && category.elements.length > 0) {
      const tmp: MenuItem[] = [];
      for (const item of category.elements) {
        if (checkAccess(item.auth)) {
          tmp.push(item);
        }
      }
      if (tmp.length > 0) {
        category.elements = tmp;
        data.push(category);
      }
    }
  }

  return data;
}
