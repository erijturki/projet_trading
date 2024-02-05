import { SelectItem } from "@mantine/core";

// to filter in select button with 1 letter
export const filtersFirstLetter = (value: string, item: SelectItem) => {
  return item?.label?.toLowerCase().startsWith(value.toLowerCase());
};

export const multiSelectFiltersFirstLetter = (
  value: string,
  selected: boolean,
  item: SelectItem
) => filtersFirstLetter(value, item);
