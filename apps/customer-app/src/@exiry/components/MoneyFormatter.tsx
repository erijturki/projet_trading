import { useTranslation } from "next-i18next";

interface Props {
  data: number;
  currency?: string;
  number?: boolean;
  noWarp?: boolean;
}

function MoneyFormatter({ data, number }: Props): JSX.Element;
function MoneyFormatter({ data, number, noWarp }: Props): string;

function MoneyFormatter({ data, number, noWarp, ...props }: Props) {
  const { i18n } = useTranslation();
  const options =
    number === true
      ? {}
      : {
          style: "currency",
          currency: props.currency || "TND",
          minimumFractionDigits: 3,
        };
  const formatted = new Intl.NumberFormat(i18n.language, options).format(data);
  if (noWarp) return formatted;
  return <span>{formatted}</span>;
}

export default MoneyFormatter;
