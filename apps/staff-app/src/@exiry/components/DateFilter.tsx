/* eslint-disable @typescript-eslint/ban-ts-comment */
import {
  DateFilterInput,
  DateFilterOperator,
  dateFilterOperator,
} from "@exiry/types/utils.types";
import { Select } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";

import { format } from "date-fns";
import "dayjs/locale/en";
import "dayjs/locale/fr";

interface Props {
  label?: string;
  value: DateFilterInput;
  onChange: (value: DateFilterInput) => void;
}

export default function DateFilter(props: Props) {
  const { t, i18n } = useTranslation();
  const { value, onChange } = props;

  const [dates, setDates] = useState<[Date | null, Date | null]>([
    value?.date_1 ? new Date(value.date_1) : null,
    value?.date_2 ? new Date(value.date_2) : null,
  ]);
  const [operator, setOperator] = useState<DateFilterInput["operator"]>(
    value?.operator || "IS_EQUAL_TO"
  );

  useEffect(() => {
    if (!operator) return;
    if (operator === "IS_SET" || operator === "IS_NOT_SET") {
      onChange({ operator });
    } else if (operator === "IS_BETWEEN" && dates[0] && dates[1]) {
      onChange({
        operator,
        date_1: format(dates[0], "yyyy-MM-dd"),
        date_2: format(dates[1], "yyyy-MM-dd"),
      });
    } else if (dates[0]) {
      onChange({ operator, date_1: format(dates[0], "yyyy-MM-dd") });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dates, operator]);

  useEffect(() => {
    const {
      operator: o,
      date_1: d1,
      date_2: d2,
    } = value || { o: null, d1: null, d2: null };
    if (o === operator) return;
    if (!o) {
      setOperator("IS_EQUAL_TO");
      setDates([null, null]);
    } else if (o === "IS_SET" || o === "IS_NOT_SET") {
      setOperator(o);
      setDates([null, null]);
    } else if (o === "IS_BETWEEN" && d1 && d2) {
      setOperator(o);
      // @ts-ignore
      setDates([d1, d2]);
    } else if (d1) {
      setOperator(o);
      // @ts-ignore
      setDates([d1, null]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const operators = dateFilterOperator.map((operator) => ({
    value: operator,
    label: t(`filters.date_operators.${operator}`),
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
          setOperator(value as DateFilterOperator);
        }}
      />

      <DatePickerInput
        locale={i18n.language}
        valueFormat="DD/MM/YYYY"
        type={operator === "IS_BETWEEN" ? "range" : "default"}
        disabled={
          !operator || operator === "IS_SET" || operator === "IS_NOT_SET"
        }
        value={operator === "IS_BETWEEN" ? dates : dates[0]}
        onChange={(values) => {
          if (Array.isArray(values)) {
            setDates(values);
          } else {
            setDates([values, null]);
          }
        }}
      />
    </div>
  );
}
