import { gql, useMutation, useQuery } from "@apollo/client";
import { default as Error } from "@exiry/components/Error";
import { Button, Loader, LoadingOverlay, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconCheck } from "@tabler/icons-react";
import { useTranslation } from "next-i18next";
import { useEffect } from "react";

export const CURRENCIES_EXCHANGE_QUERY = gql`
  query CurrenciesExchangeValues {
    currenciesExchangeValues {
      id
      value
      name
    }
  }
`;

export const UPDATE_EXCHANGE_RATE = gql`
  mutation UpdateCurrenciesExchangeRates($data: [CurrencyExchangeRateInput]) {
    updateCurrenciesExchangeRates(data: $data)
  }
`;
export interface CurrenciesExchangeValue {
  id: string;
  name: string;
  value: number;
}

interface Query {
  currenciesExchangeValues: CurrenciesExchangeValue[];
}

function ExchangeContent() {
  const { t } = useTranslation("currencies");
  const { data, loading, error } = useQuery<Query>(CURRENCIES_EXCHANGE_QUERY);

  const items = data?.currenciesExchangeValues || [];
  const [mutate] = useMutation(UPDATE_EXCHANGE_RATE, {
    refetchQueries: [CURRENCIES_EXCHANGE_QUERY],
  });
  const form = useForm({ initialValues: {} });

  useEffect(() => {
    if (!items) return;
    const tmp = {};
    for (const item of items) {
      tmp[item.id] = item.value;
    }
    form.setValues(tmp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  if (loading)
    return (
      <LoadingOverlay
        visible={loading}
        loader={<Loader color="blue" />}
        overlayBlur={2}
      />
    );
  if (error) return <Error />;
  const handleSubmit = (model: typeof form.values) => {
    let variant;
    const data = [];
    for (const [key, value] of Object.entries(
      model as CurrenciesExchangeValue
    )) {
      data.push({ id: key, value: parseFloat(value) });
    }
    mutate({ variables: { data: data } })
      .then(() => {
        variant = "success";
      })
      .catch(() => {
        variant = "success";
      })
      .finally(() => {
        const ok = variant === "success";
        showNotification({
          color: ok ? "teal" : "red",
          title: ok ? t("common:success") : t("common:error"),
          message: t(`${variant}.updated`),
          icon: <IconCheck size={16} />,
        });
      });
  };

  return (
    <form
      onSubmit={form.onSubmit(handleSubmit)}
      className="grid grid-cols-1 gap-2"
    >
      {items.map((item) => {
        const symbol = item.id.replace("exchange_", "").toUpperCase();
        return (
          <TextInput
            className="w-full"
            type="number"
            min="0"
            step="0.0001"
            key={item.id}
            label={`${symbol} (${t(item.name)})`}
            {...form.getInputProps(item.id)}
          />
        );
      })}

      <div className="mt-2 flex justify-end w-full">
        <Button type="submit">{t("common:update")}</Button>
      </div>
    </form>
  );
}

export default ExchangeContent;
