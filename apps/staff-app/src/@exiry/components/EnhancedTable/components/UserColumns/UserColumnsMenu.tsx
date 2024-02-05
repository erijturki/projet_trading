import { gql, useMutation, useQuery } from "@apollo/client";
import { Button, Checkbox, Loader, LoadingOverlay, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { ColumnsQuery, COLUMNS_QUERY } from "../../queries/custom-columns";
import { TableCol, UserColumnsWrapperProps } from "./UserColumnsWrapper";

const SET_USER_COLUMNS = gql`
  mutation SetUserColumns($input: UserColumnsInput!) {
    setUserColumns(input: $input) {
      id
      content
    }
  }
`;

type ColName = UserColumnsWrapperProps<TableCol>["tableCols"][number];

function UserColumnsMenu<T extends TableCol>(
  props: UserColumnsWrapperProps<T> & {
    onSuccess: () => void;
  }
) {
  const { t } = useTranslation();

  const tableSlug = props.tableSlug || null;
  const tableCols = props.tableCols || [];

  const [setUserColumns, mState] = useMutation(SET_USER_COLUMNS);
  const { data, loading } = useQuery<ColumnsQuery>(COLUMNS_QUERY, {
    variables: { tableSlug },
    skip: !tableSlug,
  });

  const userColumns = data?.userColumns?.content || [];

  const initialValues: Record<ColName["slug"], boolean> = {};
  for (const colName of tableCols) {
    initialValues[colName.slug.replace(".", "_")] = userColumns.includes(
      colName.slug
    );
  }

  const form = useForm({
    initialValues,
  });

  const handleSubmit = (model: typeof form.values) => {
    const content: string[] = [];
    for (const [key, value] of Object.entries(model)) {
      if (value === true) content.push(key.replace("_", "."));
    }
    let variant = "success";
    setUserColumns({ variables: { input: { tableSlug, content } } })
      .then(() => {
        props.onSuccess();
      })
      .catch(() => {
        variant = "error";
      })
      .finally(() => {
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: t(`update_user_col_message.${variant}`),
          icon: <IconCheck size={16} />,
        });
      });
  };

  return (
    <>
      <LoadingOverlay
        visible={loading}
        loader={<Loader color="blue" />}
        overlayBlur={2}
      />
      <Text color="dimmed" size="xs" className="p-1">
        {t("show_columns")}
      </Text>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        {tableCols.map((col) => (
          <Checkbox
            key={col.slug}
            className="transition-colors hover:bg-gray-100 p-1 rounded-sm"
            label={t([col.label || col.slug, col.label || col.slug])}
            {...form.getInputProps(col.slug.replace(".", "_"), {
              type: "checkbox",
            })}
          />
        ))}
        <Button
          loading={mState.loading}
          type="submit"
          size="xs"
          className="w-full mt-1"
        >
          {t("confirm")}
        </Button>
      </form>
    </>
  );
}

export default UserColumnsMenu;
