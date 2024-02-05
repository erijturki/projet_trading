import { gql, useQuery } from "@apollo/client";
import EnhancedTable from "@exiry/components/EnhancedTable";
import RefetchButton from "@exiry/components/EnhancedTable/buttons/RefetchButton";
import { withCellVP } from "@exiry/components/EnhancedTable/components/Unspecified";
import TextTrimmer from "@exiry/components/TextTrimmer";
import { Badge, Card } from "@mantine/core";
import { ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { useTranslation } from "next-i18next";
import { useMemo } from "react";

export const INVALID_EMAILS_QUERY = gql`
  query InvalidEmails {
    invalidEmails {
      id
      emailsInCopy
      content
      reason
      senderEmail
      subject
    }
  }
`;

export interface Data {
  invalidEmails: InvalidEmail[];
}

export interface InvalidEmail {
  id: string;
  emailsInCopy: string;
  content: string;
  reason: string;
  senderEmail: string;
  subject: string;
}

export default function InvalidEmailsTable() {
  const { t } = useTranslation("invalidEmails");

  const { data, loading, error, refetch } =
    useQuery<Data>(INVALID_EMAILS_QUERY);
  const emails = data?.invalidEmails || [];

  const columnHelper = createColumnHelper<InvalidEmail>();

  const columns = useMemo<ColumnDef<InvalidEmail>[]>(
    () => [
      columnHelper.accessor("id", {
        header: "#",
        cell: (info) => {
          const value = info.getValue();
          return <span className="font-bold">{value}</span>;
        },
      }),
      columnHelper.accessor("subject", {
        header: t("subject"),
        cell: withCellVP(),
      }),
      columnHelper.accessor("content", {
        header: t("content"),
        cell: (info) => {
          const description = info.row.original.content || "";

          return <TextTrimmer className="w-full" text={description} max={30} />;
        },
      }),
      columnHelper.accessor("reason", {
        header: t("reason"),
        cell: (info) => {
          const reason = info.row.original.reason || "";

          return <TextTrimmer className="w-full" text={reason} max={30} />;
        },
      }),
      columnHelper.accessor("senderEmail", {
        header: t("sender_email"),
        cell: withCellVP(),
      }),

      columnHelper.accessor("emailsInCopy", {
        header: t("emails_in_copy"),
        cell: withCellVP((info) => {
          const value = info.getValue();
          const tab = JSON.parse(value);
          return (
            <div className="flex flex-col gap-2">
              {tab.map((item) => (
                <Badge color="green" key={item.id}>
                  {item}
                </Badge>
              ))}
            </div>
          );
        }),
      }),
    ],
    [columnHelper, t]
  );

  return (
    <Card padding="sm" className="overflow-visible">
      <>
        <div className="flex justify-between mb-3">
          <div className="flex gap-2 ">
            <RefetchButton loading={loading} refetch={refetch} />
          </div>
        </div>
        <EnhancedTable
          loading={loading}
          columns={columns}
          error={!!error}
          data={emails}
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          // TODO will be removed

          options={{
            refetch,
          }}
        />
      </>
    </Card>
  );
}
