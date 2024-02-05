import { gql } from "@apollo/client";

export const COLUMNS_QUERY = gql`
  query UserColumns($tableSlug: TableSlugs!) {
    userColumns(tableSlug: $tableSlug) {
      id
      content
    }
  }
`;

export interface ColumnsQuery {
  userColumns: UserColumns;
}

export interface UserColumns {
  id: string;
  content: string[];
}
