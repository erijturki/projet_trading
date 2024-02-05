import FilterButtonUI from "@app/components/FilterButtonUI";
import withAccess from "@exiry/HOC/withAccess";
import { createStyles, Menu } from "@mantine/core";
import { FilterName, useTableContext } from "../TableContext";
import SimpleFilterMenu from "./SimpleFilterMenu";

const useStyles = createStyles(() => ({
  dropdown: {
    "& > div": {
      display: "flex",
      flexDirection: "column",
      gap: "0.2rem",
    },
  },
}));

function SimpleFilterHandler() {
  const { filters } = useTableContext();
  const { classes } = useStyles();

  const keys = Object.keys(filters) as FilterName[];
  let activeFilters = 0;
  for (const filter of keys) {
    const value = filters[filter];
    // Check if the value is OK
    if (Array.isArray(value)) {
      if (!!value[0]) activeFilters++;
    }
  }

  return (
    <Menu withArrow classNames={{ dropdown: classes.dropdown }}>
      <Menu.Target>
        <FilterButtonUI activeFilters={activeFilters} />
      </Menu.Target>
      <Menu.Dropdown p="md">
        <SimpleFilterMenu />
      </Menu.Dropdown>
    </Menu>
  );
}

export default withAccess(SimpleFilterHandler, { slug: "activity-log" });
