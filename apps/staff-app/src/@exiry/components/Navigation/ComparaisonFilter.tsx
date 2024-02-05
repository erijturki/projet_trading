/* eslint-disable @typescript-eslint/ban-ts-comment */
import {
  ComparisonFilterInput,
  comparisonFilterOperator,
  ComparisonFilterOperator,
} from "@exiry/types/utils.types";
import { Select, TextInput } from "@mantine/core";
import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";

interface Props {
  label?: string;
  value: ComparisonFilterInput;
  onChange: (value: ComparisonFilterInput) => void;
}

export default function ComparisonFilter(props: Props) {
  const { t } = useTranslation();
  const { value, onChange } = props;
  console.log(value?.total === null ? null : value?.total?.toString());
  const [total, setTotal] = useState<string>(
    // value?.total ? value.total.toString() : null
    value?.total === null ? null : value?.total?.toString()
  );
  const [operator, setOperator] = useState<ComparisonFilterInput["operator"]>(
    value?.operator || "EQUAL_TO"
  );

  console.log({ value });
  useEffect(() => {
    if (!operator) return;
    const newTotal = total
      ? parseFloat(
          total.replaceAll(" ", "").replaceAll(" ", "").replace(",", ".")
        )
      : null;
    onChange({
      operator,
      total: newTotal,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [operator, total]);

  useEffect(() => {
    const { operator: o, total: d1 } = value || { o: null, d1: null };
    if (o === operator) return;
    if (!o) {
      setOperator("EQUAL_TO");
      setTotal(null);
    } else if (d1) {
      setOperator(o);
      // @ts-ignore
      setTotal([d1, null]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const operators = comparisonFilterOperator.map((operator) => ({
    value: operator,
    label: t(`filters.comparison_operator.${operator}`),
  }));

  return (
    <div className="flex gap-2 items-end">
      <Select
        label={props.label || t("filters.date")}
        placeholder={t("filters.date_operator")}
        clearable
        className="w-36"
        value={operator}
        data={operators}
        onChange={(value) => {
          setOperator(value as ComparisonFilterOperator);
        }}
      />

      <TextInput
        placeholder={t("filters.pick_date")}
        type={"default"}
        value={total || ""}
        onChange={(values) => {
          setTotal(values.currentTarget.value);
        }}
      />
    </div>
  );
}
