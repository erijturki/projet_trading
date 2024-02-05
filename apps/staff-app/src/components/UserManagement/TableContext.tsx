import {
  ApolloError,
  ApolloQueryResult,
  gql,
  OperationVariables,
  useQuery,
} from "@apollo/client";
import { useDisclosure } from "@mantine/hooks";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

const TableContext = createContext<TableContextInterface>(null);

export const TableProvider = TableContext.Provider;

export const USERS_QUERY = gql`
  query users($search: String) {
    users(search: $search) {
      totalCount
      nodes {
        ... on User {
          id
          email
          archivedEmail
          firstName
          lastName
          lastLogin
          phoneNumber

          role {
            id
            name
          }
          isActive
        }
      }
    }
  }
`;

export interface User {
  id: string;
  email: string;
  archivedEmail: string;
  firstName: string;
  lastName: string;
  lastLogin: number;
  phoneNumber: string;
  canBeDeleted: boolean;
  title: string;
  businessUnites: BusinessUnite[];
  role: Role;
  isActive: boolean;
}

export interface BusinessUnite {
  id: string;
  name: string;
}

export interface Role {
  name: string;
}

interface Query {
  users: {
    totalCount: number;
    nodes: User[];
  };
}

interface TableContextInterface {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  users: User[];
  loading: boolean;
  error: ApolloError;
  opened: boolean;
  open: Dispatch<SetStateAction<boolean>>;
  close: Dispatch<SetStateAction<boolean>>;
  refetch: (
    variables?: Partial<OperationVariables>
  ) => Promise<ApolloQueryResult<Query>>;
}

export function UsersTableContainer(props) {
  const [searchText, setSearchText] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);

  const { data, loading, error, refetch } = useQuery<Query>(USERS_QUERY, {
    notifyOnNetworkStatusChange: true,
    variables: { search: searchText },
  });

  const payload = data?.users;
  const users = payload?.nodes || [];

  return (
    <TableProvider
      value={{
        searchText,
        setSearchText,
        opened,
        open,
        close,
        users,
        loading,
        error,
        refetch,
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
