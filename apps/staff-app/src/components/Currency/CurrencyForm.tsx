import { gql, useMutation, useQuery } from "@apollo/client";
import ErrorComponent from "@exiry/components/Error";
import { required } from "@exiry/helpers/formValidators";
import { Button, NumberInput, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useEffect } from "react";
import { CURRENCIES_QUERY, Currency } from "./CurrencyTable";

export const CURRENCY_QUERY = gql`
  query Currency($id: ID!) {
    currency(id: $id) {
      id
      name
      symbol
      decimals
    }
  }
`;

interface Query {
  currency: Currency;
}

export const CURRENCY_MUTATION = gql`
  mutation CreateUpdateCurrencies(
    $id: ID!
    $isNew: Boolean!
    $createInput: CreateCurrencyInput!
    $updateInput: UpdateCurrencyInput!
  ) {
    createCurrency(input: $createInput) @include(if: $isNew) {
      id
      name
      symbol
      decimals
    }
    updateCurrency(id: $id, input: $updateInput) @skip(if: $isNew) {
      id
      name
      symbol
      decimals
    }
  }
`;

interface Props {
  id?: number;
  cancel?: () => void;
}

export default function CurrencyForm({ id, cancel }: Props) {
  const isNew = !id;
  const { t } = useTranslation("currencies");
  const { data, ...queryState } = useQuery<Query>(CURRENCY_QUERY, {
    variables: { id: id },
    skip: isNew,
  });

  const [mutate, mutationState] = useMutation(CURRENCY_MUTATION, {
    refetchQueries: [CURRENCIES_QUERY],
  });

  const item = data?.currency || null;
  const loading = queryState.loading || mutationState.loading;

  const form = useForm({
    initialValues: {
      name: "",
      symbol: "",
      decimals: item?.decimals,
    },
    validate: {
      name: required,
      symbol: required,
    },
  });

  useEffect(() => {
    if (!item) return;
    const dbData = {
      name: item?.name || "",
      symbol: item?.symbol || "",
      decimals: item?.decimals,
    };
    form.setValues(dbData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);

  const handleSubmit = (model: typeof form.values) => {
    let variant = "success";

    const data = {
      name: model.name,
      symbol: model.symbol,
      decimals: model.decimals,
    };

    mutate({
      variables: {
        isNew,
        id: id ? id.toString() : "",
        createInput: data,
        updateInput: data,
      },
    })
      .then(() => {
        // Close the modal
        if (typeof cancel === "function") cancel();
      })
      .catch((error) => {
        variant = "error";
        if (process.env.NODE_ENV !== "production") {
          console.error(error);
        }
      })
      .finally(() => {
        const message = t(
          `currencies:${variant}.${isNew ? "create" : "update"}`,
          {}
        );
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: message,
          icon: <IconCheck size={16} />,
        });
      });
  };

  if (queryState.error) return <ErrorComponent retry={queryState.refetch} />;

  return (
    <form
      onSubmit={form.onSubmit((values) => handleSubmit(values))}
      className="grid gap-1"
    >
      <TextInput
        withAsterisk
        label={t("name")}
        required
        disabled={loading}
        autoFocus
        {...form.getInputProps("name")}
      />
      <TextInput
        withAsterisk
        label={t("symbol")}
        required
        disabled={loading}
        autoFocus
        {...form.getInputProps("symbol")}
      />
      <NumberInput
        withAsterisk
        label={t("decimals")}
        required
        disabled={loading}
        autoFocus
        type="number"
        {...form.getInputProps("decimals")}
      />

      <div className="flex justify-end mt-4 gap-1">
        <Button
          color="gray"
          variant="outline"
          onClick={cancel}
          disabled={loading}
        >
          {t("common:cancel")}
        </Button>
        <Button
          type="submit"
          color="primary"
          className="w-160"
          loading={mutationState.loading}
          disabled={loading}
        >
          {t("common:save")}
        </Button>
      </div>
    </form>
  );
}
