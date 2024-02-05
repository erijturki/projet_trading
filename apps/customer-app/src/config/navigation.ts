export interface MenuItem {
  slug: string;
  url: string;
  id: string;
  childItems?: MenuItem[];
}

export const mainMenu: MenuItem[] = [
  {
    slug: "dashboard",
    url: "/dashboard",
    id: "dashboard",
  },
];

export const navigation = mainMenu;
