import {
  ApolloError,
  ApolloQueryResult,
  gql,
  OperationVariables,
  useQuery,
} from "@apollo/client";
import { DateFilterInput, Nullable } from "@exiry/types/utils.types";
import { PaginationState } from "@tanstack/react-table";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

const TableContext = createContext<TableContextInterface>(null);
export const TableProvider = TableContext.Provider;

export const ACTIVITY_LOG_QUERY = gql`
  query ActivityLogs(
    $search: String
    $pagination: PaginationOffset
    $orderBy: ActivityLogOrderBy
    $date: DateFilterInput
  ) {
    activityLogs(
      search: $search
      pagination: $pagination
      orderBy: $orderBy
      date: $date
    ) {
      nodes {
        ... on ActivityLog {
          description
          userName
          userEmail
          createdAt
        }
      }
      totalCount
    }
  }
`;
export interface ActivityLog {
  description: string;
  userName: string;
  userEmail: string;
  createdAt: string;
}

interface Query {
  activityLogs: {
    totalCount: number;
    nodes: ActivityLog[];
  };
}

export interface SetFilterPayload {
  name: string;
  value: unknown;
}
export type Filters = Partial<
  Nullable<{
    date: DateFilterInput;
  }>
>;

export type FilterName = keyof Filters;

export interface ActivityLogsAppState {
  filters: Filters;
}

interface TableContextInterface {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  setFilter: <T extends FilterName>(name: T, value: Filters[T]) => void;
  resetFilters: () => void;
  activityLogs: ActivityLog[];
  totalCount: number;
  loading: boolean;
  error: ApolloError;
  refetch: (
    variables?: Partial<OperationVariables>
  ) => Promise<ApolloQueryResult<Query>>;
  pageIndex: number;
  pageSize: number;
  setPagination: React.Dispatch<PaginationState>;
}

export function TableContextContainer(props) {
  const [searchText, setSearchText] = useState("");
  const [filters, setFilters] = useState<Filters>({});

  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 15,
  });

  const { data, loading, error, refetch } = useQuery<Query>(
    ACTIVITY_LOG_QUERY,
    {
      notifyOnNetworkStatusChange: true,
      variables: {
        search: searchText,
        date: filters.date,
        pagination: {
          offset: pageIndex * pageSize,
          limit: pageSize,
        },
      },
    }
  );

  const payload = data?.activityLogs;
  const activityLogs = payload?.nodes || [];
  const totalCount = payload?.totalCount || 0;

  const setFilter = <T extends FilterName>(name: T, value: Filters[T]) => {
    setFilters({ ...filters, [name]: value });
  };

  const resetFilters = () => setFilters({});

  return (
    <TableProvider
      value={{
        searchText,
        setSearchText,
        filters,
        setFilters,
        setFilter,
        resetFilters,
        activityLogs,
        totalCount,
        loading,
        error,
        refetch,
        pageIndex,
        pageSize,
        setPagination,
      }}
    >
      {props.children}
    </TableProvider>
  );
}

export function useTableContext() {
  const state = useContext(TableContext);

  if (!state) {
    throw new Error(
      "useTableContext must be used within a TableContextProvider"
    );
  }

  return state;
}

export default TableContext;
