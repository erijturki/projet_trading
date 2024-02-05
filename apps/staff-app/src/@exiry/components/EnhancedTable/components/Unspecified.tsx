import { Text } from "@mantine/core";
import { CellContext, ColumnDefTemplate, RowData } from "@tanstack/react-table";
import { useTranslation } from "next-i18next";

export default function Unspecified() {
  const { t } = useTranslation();
  return (
    <Text className="text-gray-500 italic">{t("common:unspecified")}</Text>
  );
}

export function withCellVP<T extends RowData, V = unknown>(
  fn?: (info: CellContext<T, V>) => JSX.Element
): ColumnDefTemplate<CellContext<T, V>> {
  return function Cell(info: CellContext<T, V>) {
    const value = info.getValue();
    if (!value) return <Unspecified />;
    return fn ? fn(info) : value;
  };
}
