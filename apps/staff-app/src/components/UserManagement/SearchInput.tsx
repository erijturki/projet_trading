import { createStyles, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";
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
  const { classes } = useStyle();
  const { setSearchText } = useTableContext();
  const [value, setValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => setSearchText(value), 500);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <TextInput
      placeholder={t("search")}
      value={value || ""}
      icon={<IconSearch size={14} />}
      classNames={classes}
      onChange={(event) => setValue(event.target.value)}
    />
  );
}

export default SearchInput;
