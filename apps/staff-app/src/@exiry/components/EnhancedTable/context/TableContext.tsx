import { Table } from "@tanstack/react-table";
import { createContext, ReactNode, useContext } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type T = any;

export interface TableContextValues {
  data: T[];
  table: Table<T>;
  colNumber: number;
}

const TableContext = createContext<TableContextValues | null>(null);

interface Props {
  children: ReactNode;
  data: T[];
  table: Table<T>;
}

export function TableContextProvider(props: Props) {
  const { children, ...rest } = props;
  const colNumber = rest.table.getAllColumns().length;

  return (
    <TableContext.Provider value={{ ...rest, colNumber }}>
      {children}
    </TableContext.Provider>
  );
}

export function useTableContext() {
  const state = useContext(TableContext);

  if (state === undefined) {
    throw new Error(
      "useTableContext must be used within a TableContextProvider"
    );
  }

  return state;
}

export default TableContext;
