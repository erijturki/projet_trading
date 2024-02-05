import DateFormatter from "@exiry/components/DateFormatter";
import RefetchButton from "@exiry/components/EnhancedTable/buttons/RefetchButton";
import EnhancedTable from "@exiry/components/EnhancedTable/EnhancedTable";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { useTranslation } from "next-i18next";
import { useMemo } from "react";
import Filters from "./Filters";
import SearchInput from "./SearchInput";
import { ActivityLog, useTableContext } from "./TableContext";

function ActivityLogs() {
  const {
    setPagination,
    totalCount,
    pageIndex,
    pageSize,
    loading,
    refetch,
    activityLogs,
    error,
  } = useTableContext();

  const { t } = useTranslation("activityLog");
  const columnHelper = createColumnHelper<ActivityLog>();

  const columns = useMemo<ColumnDef<ActivityLog>[]>(
    () => [
      columnHelper.accessor("description", {
        header: t("description"),
        cell: (info) => {
          const value = info.getValue();
          if (!value) {
            return (
              <span className="text-gray-500 italic">
                {t("common:unspecified")}
              </span>
            );
          }
          return value;
        },
      }),
      columnHelper.accessor("userName", {
        header: t("userName"),
        cell: (info) => {
          const value = info.getValue();
          if (!value) {
            return (
              <span className="text-gray-500 italic">
                {t("common:unspecified")}
              </span>
            );
          }
          return value;
        },
      }),
      columnHelper.accessor("userEmail", {
        header: t("email"),
        cell: (info) => {
          const value = info.getValue();
          if (!value) {
            return (
              <span className="text-gray-500 italic">
                {t("common:unspecified")}
              </span>
            );
          }
          return value;
        },
      }),
      columnHelper.accessor("createdAt", {
        header: t("createdAt"),
        cell: (info) => {
          const value = info.getValue();
          if (!value) {
            return (
              <span className="text-gray-500 italic">
                {t("common:unspecified")}
              </span>
            );
          }
          return <DateFormatter date={value} />;
        },
      }),
    ],
    [columnHelper, t]
  );

  return (
    <>
      <div className="flex justify-between mb-3">
        <SearchInput />
        <div className="flex gap-2">
          <Filters />
          <RefetchButton loading={loading} refetch={refetch} />
        </div>
      </div>
      <EnhancedTable
        loading={loading}
        columns={columns}
        error={!!error}
        data={activityLogs || []}
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        // TODO will be removed
        async={{
          onPaginationChange: setPagination,
          pagination: { pageIndex, pageSize },
          totalCount: totalCount,
          pageCount: Math.ceil(totalCount / pageSize),
        }}
        options={{
          refetch: refetch,
        }}
      />
    </>
  );
}

export default ActivityLogs;
