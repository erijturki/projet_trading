import { ColumnDef, RowData } from "@tanstack/react-table";
import { TableCol } from "./UserColumnsWrapper";

export function extractCols<T extends RowData, V = unknown>(
  columns: ColumnDef<T, V>[]
) {
  const cols: TableCol[] = [];
  for (const col of columns) {
    if (!("accessorKey" in col)) continue;
    cols.push({
      slug: col.accessorKey as string,
      label: col.header as string,
    });
  }
  return cols;
}
