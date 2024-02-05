import { Badge } from "@exiry/components/Navigation/ExiryNavBadge";
import { IconDashboard, TablerIconsProps } from "@tabler/icons-react";

export type MenuItemType = "group" | "item" | "divider" | "collapse" | "link";

interface MenuItem {
  id: string;
  type: MenuItemType;
}

export interface MenuItemCollapse extends MenuItem {
  id: string;
  slug: string;
  subtitle?: string;
  type: "collapse";
  auth: string;
  badge?: Badge;
  Icon?: (props: TablerIconsProps) => JSX.Element;
  iconClass?: string;
  url?: string;
  disabled?: boolean;
  children: Children;
}

export interface MenuItemGroup extends MenuItem {
  id: string;
  slug: string;
  subtitle?: string;
  type: "group";
  auth: string;
  badge?: Badge;
  iconClass?: string;
  url?: string;
  disabled?: boolean;
  children: (
    | MenuItemItem
    | MenuItemCollapse
    | MenuItemDivider
    | MenuItemLink
  )[];
}

export interface MenuItemItem extends MenuItem {
  id: string;
  slug: string;
  subtitle?: string;
  type: "item";
  auth: string;
  badge?: Badge;
  Icon?: (props: TablerIconsProps) => JSX.Element;
  iconClass?: string;
  url: string;
  disabled?: boolean;
  children?: Children;
}

export interface MenuItemLink extends MenuItem {
  id: string;
  slug: string;
  subtitle?: string;
  type: "link";
  auth: string;
  badge?: Badge;
  Icon?: (props: TablerIconsProps) => JSX.Element;
  iconClass?: string;
  url: string;
  disabled?: boolean;
  children?: Children;
}

export interface MenuItemDivider extends MenuItem {
  id: string;
  type: "divider";
}

export type Menu = (
  | MenuItemGroup
  | MenuItemItem
  | MenuItemCollapse
  | MenuItemDivider
  | MenuItemLink
)[];

type Children = (MenuItemItem | MenuItemCollapse | MenuItemLink)[];

export const main: Menu = [
  {
    id: "applications",
    slug: "portal",
    type: "group",
    auth: "login",
    children: [
      {
        id: "dashboard",
        slug: "dashboard",
        type: "item",
        Icon: IconDashboard,
        url: "/app/dashboard",
        auth: "login",
      },
    ],
  },
];

export const mainMenu: MenuItem[] = [];

export const navigation = mainMenu;
