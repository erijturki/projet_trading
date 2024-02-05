import { createStyles, Input } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useTableContext } from "./TableContext";
const useStyle = createStyles((theme) => ({
  input: {
    width: `calc(${theme.spacing.xs}*14)`,
    transition: "width ease-in-out 200ms",
    "&:focus": {
      width: `calc(${theme.spacing.md}*14)`,
    },
  },
}));
function SearchInput() {
  const { t } = useTranslation();
  const { searchText, setSearchText } = useTableContext();
  const { classes } = useStyle();

  return (
    <Input
      placeholder={t("search")}
      classNames={classes}
      aria-label="search"
      value={searchText || ""}
      onChange={(event) => setSearchText(event.target.value)}
    />
  );
}

export default SearchInput;
