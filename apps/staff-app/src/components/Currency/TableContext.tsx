/* eslint-disable @typescript-eslint/no-explicit-any */
import { QueryResult } from "@apollo/client";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

interface TableContextInterface extends QueryResult {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  filters: any;
  setFilters: Dispatch<SetStateAction<any>>;
  setQueryState: Dispatch<SetStateAction<QueryResult>>;
}

const TableContext = createContext<TableContextInterface>(null);
export const TableProvider = TableContext.Provider;

export function TableContextContainer(props) {
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState({});
  const [queryState, setQueryState] = useState<QueryResult>({} as QueryResult);

  return (
    <TableProvider
      value={{
        searchText,
        setSearchText,
        setQueryState,
        filters,
        setFilters,
        ...queryState,
      }}
    >
      {props.children}
    </TableProvider>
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
