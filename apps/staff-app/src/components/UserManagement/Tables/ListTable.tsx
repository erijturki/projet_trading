import EnhancedTable from "@exiry/components/EnhancedTable";
import RefetchButton from "@exiry/components/EnhancedTable/buttons/RefetchButton";
import { withCellVP } from "@exiry/components/EnhancedTable/components/Unspecified";
import SinceDate from "@exiry/components/SinceDate";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { useTranslation } from "next-i18next";
import { useMemo } from "react";
import SearchInput from "../SearchInput";
import { User, useTableContext } from "../TableContext";
import BtnUserDeleteComponent from "../misc/BtnUserDeleteComponent";
import UpdateUserButton from "../misc/UpdateUserButton";
import UserSwitchComponent from "../misc/UserSwitchComponent";

function UsersTable() {
  const { t } = useTranslation("user");

  const columnHelper = createColumnHelper<User>();

  const { loading, refetch, users, error } = useTableContext();

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      columnHelper.accessor("firstName", {
        header: t("first_name"),
        cell: withCellVP(),
      }),
      columnHelper.accessor("lastName", {
        header: t("last_name"),
        cell: withCellVP(),
      }),
      columnHelper.accessor("email", {
        header: t("email"),
        cell: (info) => {
          const email = info.row.original.email;
          if (email) {
            return <div className="text-blue-500">{email}</div>;
          }
          const archivedEmail = info.row.original.archivedEmail;

          return <div className="text-red-strong">{archivedEmail}</div>;
        },
      }),
      columnHelper.accessor("phoneNumber", {
        header: t("phoneNumber"),
        cell: withCellVP(),
      }),
      columnHelper.accessor("lastLogin", {
        header: t("last_login"),
        cell: withCellVP((info) => {
          return <SinceDate date={info.getValue()} />;
        }),
      }),
      columnHelper.accessor("role.name", {
        header: t("role"),
        cell: withCellVP(),
      }),

      columnHelper.accessor("isActive", {
        header: t("active_status"),
        cell: (info) => {
          const value = info.getValue();
          return (
            <UserSwitchComponent
              value={value}
              id={info.row.original.id}
              name={info.row?.original?.firstName}
            />
          );
        },
      }),
      columnHelper.display({
        size: 10,
        header: t("common:actions"),
        cell: ({ row }) => {
          return (
            <div className="flex items-center gap-1">
              <UpdateUserButton user={row.original} />
              <BtnUserDeleteComponent
                userId={row.original.id}
                name={row.original.firstName}
              />
            </div>
          );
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
          <RefetchButton loading={loading} refetch={refetch} />
        </div>
      </div>
      <EnhancedTable
        loading={loading}
        columns={columns}
        error={!!error}
        data={users || []}
        options={{ refetch }}
      />
    </>
  );
}

export default UsersTable;
