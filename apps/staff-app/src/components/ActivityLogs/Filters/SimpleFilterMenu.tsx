import DateFilter from "@exiry/components/DateFilter";
import { Button, Text } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useTableContext } from "../TableContext";

function SimpleFilterMenu() {
  const { t } = useTranslation("activityLog");
  const { filters, setFilter, resetFilters } = useTableContext();

  return (
    <>
      <div className="w-full text-grey flex justify-between items-center">
        <Text color="dimmed" size="xs">
          {t("common:filters.filter_by")}
        </Text>
        <Button
          onClick={() => resetFilters()}
          variant="light"
          className="ml-8"
          color="primary"
          size="xs"
        >
          {t("common:filters.reset_filters")}
        </Button>
      </div>

      <DateFilter
        value={filters.date}
        onChange={(value) => setFilter("date", value)}
      />
    </>
  );
}

export default SimpleFilterMenu;
