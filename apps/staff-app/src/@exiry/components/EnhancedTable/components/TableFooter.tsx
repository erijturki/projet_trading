import { Pagination, Select, Text } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useOptions } from "../context/OptionsContext";
import { useTableContext } from "../context/TableContext";

interface PerPageOption {
  label: string;
  value: string;
}

export default function TableFooter() {
  const { t } = useTranslation();

  const { table, data } = useTableContext();
  const { options, async } = useOptions();

  const pagination = table.getState().pagination;

  const pageIndex = pagination.pageIndex;
  const pageSize = pagination.pageSize;

  const totalCount = async?.totalCount ?? data.length ?? 0;
  const pageCount = async?.pageCount ?? data.length / pageSize ?? 1;

  const from = pageIndex * pageSize + 1;
  const to = from + pageSize > totalCount ? totalCount : from + pageSize;

  const rowsPerPageOptions: PerPageOption[] = [];
  if (options.rowsPerPageOptions) {
    rowsPerPageOptions.push(
      ...options.rowsPerPageOptions.map((value) => ({
        label: value.toString(),
        value: value.toString(),
      }))
    );
  } else {
    rowsPerPageOptions.push(
      ...[5, 10, 25].map((value) => ({
        label: value.toString(),
        value: value.toString(),
      }))
    );
  }
  rowsPerPageOptions.push({
    label: t("table.all"),
    value: (totalCount + 1).toString(),
  });

  const totalPages = Math.ceil(pageCount);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-4 justify-between items-center mt-4">
      <div>
        <Text color="dimmed" size="sm">
          {t("table.showing_from_to_of", { from, to, totalCount })}
        </Text>
      </div>
      <div className="flex justify-between items-center gap-2">
        <Text size="sm" className="hidden md:block">
          {t("table.rows_per_page")}
        </Text>
        <Select
          styles={{ input: { height: 32, minHeight: 32, width: "6rem" } }}
          onChange={(value) => table.setPageSize(parseInt(value))}
          value={pageSize.toString()}
          data={rowsPerPageOptions}
        />
        <Pagination
          total={totalPages}
          value={pageIndex + 1}
          withEdges={pageCount > 100}
          onChange={(page) => table.setPageIndex(page - 1)}
        />
      </div>
    </div>
  );
}
