import { gql, useQuery } from "@apollo/client";
import EnhancedTable from "@exiry/components/EnhancedTable";
import RefetchButton from "@exiry/components/EnhancedTable/buttons/RefetchButton";
import ErrorComponent from "@exiry/components/Error";
import { Button, Loader, LoadingOverlay, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { useTranslation } from "next-i18next";
import { useMemo } from "react";
import CurrencySwitchButton from "./Buttons/CurrencySwitchButton";
import { DeleteCurrencyButton } from "./Buttons/DeleteCurrencyButton";
import UpdateCurrencyButton from "./Buttons/UpdateCurrencyButton";
import CurrencyForm from "./CurrencyForm";

export const CURRENCIES_QUERY = gql`
  query Currencies {
    currencies {
      id
      name
      symbol
      decimals
      isBlocked
    }
  }
`;

interface Query {
  currencies: Currency[];
}

export interface Currency {
  id: string;
  name: string;
  symbol: string;
  decimals: number;
  isBlocked: boolean;
}

export default function CurrenciesTables() {
  const { t } = useTranslation("currencies");
  const [opened, { open, close }] = useDisclosure(false);

  const { data, loading, error, refetch } = useQuery<Query>(CURRENCIES_QUERY);
  const currencies = data?.currencies || [];
  const columnHelper = createColumnHelper<Currency>();
  const columns = useMemo<ColumnDef<Currency>[]>(
    () => [
      columnHelper.accessor("id", {
        header: "#",
        cell: (info) => {
          const value = info.getValue();
          return <span className="font-bold">{value}</span>;
        },
      }),

      columnHelper.accessor("name", {
        header: t("name"),
        cell: (info) => {
          const value = info.getValue();
          if (!value) {
            return (
              <span className="text-gray-500 italic">
                {t("common:unspecified")}
              </span>
            );
          }
          return <div className="flex gap-4 items-center">{t(`${value}`)}</div>;
        },
      }),
      columnHelper.accessor("decimals", {
        header: t("decimals"),
        cell: (info) => {
          const value = info.getValue();
          if (!value) {
            return (
              <span className="text-gray-500 italic">
                {t("common:unspecified")}
              </span>
            );
          }
          return <div className="flex gap-4 items-center">{value}</div>;
        },
      }),
      columnHelper.accessor("isBlocked", {
        header: t("blocked"),
        cell: ({ row }) => {
          const item = row.original;

          return (
            <div className="flex items-center">
              <CurrencySwitchButton
                id={parseInt(item.id)}
                isBlocked={item.isBlocked}
              />
            </div>
          );
        },
      }),
      columnHelper.display({
        size: 10,
        header: t("common:actions"),
        cell: ({ row }) => {
          const item = row.original;

          return (
            <div className="flex items-center gap-1">
              <UpdateCurrencyButton id={parseInt(item.id)} />
              <DeleteCurrencyButton id={parseInt(item.id)} />
            </div>
          );
        },
      }),
    ],
    [columnHelper, t]
  );
  if (loading) {
    return (
      <LoadingOverlay
        visible={loading}
        loader={<Loader color="blue" />}
        overlayBlur={2}
      />
    );
  }
  if (error) {
    return <ErrorComponent />;
  }
  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        title={t("currencies:create_currency")}
      >
        <CurrencyForm cancel={close} />
      </Modal>
      <div className="flex gap-2 justify-end mr-2 mb-2">
        <RefetchButton loading={loading} refetch={refetch} />
        <Button onClick={open} className="whitespace-no-wrap">
          {t("common:create")}
        </Button>
      </div>

      <EnhancedTable
        loading={loading}
        columns={columns}
        error={!!error}
        data={currencies}
        options={{
          refetch,
        }}
      />
    </>
  );
}
