import { ActionIcon, createStyles, Menu } from "@mantine/core";
import { IconLayoutColumns } from "@tabler/icons-react";
import { useState } from "react";
import UserColumnsMenu from "./UserColumnsMenu";

const useStyles = createStyles(() => ({
  dropdown: {
    "& > div": {
      display: "flex",
      flexDirection: "column",
      gap: "0.2rem",
    },
  },
}));

export type ColName = Readonly<string>;

export interface TableCol {
  slug: ColName;
  label?: string;
}

export interface UserColumnsWrapperProps<T extends TableCol> {
  tableSlug: string;
  tableCols: T[];
}

function UserColumnsWrapper<T extends TableCol>(
  props: UserColumnsWrapperProps<T>
) {
  const { classes } = useStyles();
  const [opened, setOpened] = useState(false);

  return (
    <Menu
      withArrow
      opened={opened}
      onChange={setOpened}
      classNames={{ dropdown: classes.dropdown }}
    >
      <Menu.Target>
        <ActionIcon size="lg" className="min-w-0">
          <IconLayoutColumns />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <UserColumnsMenu {...props} onSuccess={() => setOpened(false)} />
      </Menu.Dropdown>
    </Menu>
  );
}

export default UserColumnsWrapper;
