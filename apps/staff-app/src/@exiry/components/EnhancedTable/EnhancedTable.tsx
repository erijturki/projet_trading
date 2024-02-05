import { Table } from "@mantine/core";
import {
  ColumnDef,
  getCoreRowModel,
  getExpandedRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  OnChangeFn,
  PaginationState,
  Row,
  SortingState,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";
import {
  Dispatch,
  MouseEventHandler,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import TableBody from "./components/TableBodyHandler";
import TableFooter from "./components/TableFooter";
import TableHeader from "./components/TableHeader";
import OptionsContext from "./context/OptionsContext";
import { TableContextProvider } from "./context/TableContext";

export type TableItem = object;
type FooterClasses = "root" | "inner";

export type EnhancedTableClasses = {
  footer?: Partial<Record<FooterClasses, string>>;
  header?: Partial<Record<"cell" | "root", string>>;
  cell?: string;
  row?: string;
};

export type EnhancedTableOptions<T extends TableItem> = Partial<{
  icon: string;
  title: string;
  description: string;
  dense: boolean;
  selectable: boolean;
  subRow: (row: Row<T>) => ReactNode;
  refetch: () => void;
  initialPageSize: number;
  /** If to have a responsive table */
  mobileCard: boolean;
  filter: unknown;
  hideActionFromHeader: boolean;
  tableRowHover: boolean;
  loadingSkeletonCount: number;
  rowsPerPageOptions?: number[];
}>;

export interface AsyncTableOptions {
  pageCount: number;
  totalCount: number;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  setOrderBy: Dispatch<SetStateAction<unknown>>;
  orderBy: unknown;
}

interface Props<T extends TableItem> {
  data: T[];
  columns: ColumnDef<T, TableItem>[];

  id?: string;

  onRowClick?: (event: MouseEventHandler, row: Row<T>) => void;
  loading?: boolean;
  error?: boolean;
  classes?: EnhancedTableClasses;
  options?: EnhancedTableOptions<T>;
  async?: AsyncTableOptions;
}

export default function EnhancedTable<T extends TableItem>(props: Props<T>) {
  // Get the props
  const { data, error } = props;
  const loading = props.loading || false;
  const classes: EnhancedTableClasses = props.classes || {};

  // Get the options
  const options = props.options || ({} as EnhancedTableOptions<T>);
  options.selectable = options.selectable || false;
  options.filter = options.filter || undefined;

  // Table state
  const [sorting, setSorting] = useState<SortingState>([]);

  const [render, setToRender] = useState(false);

  useEffect(() => {
    setToRender(true);
  }, []);

  // React table plugins (order is important)
  const tableOptions: TableOptions<T> = {
    columns: props.columns,
    data,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  };
  if (options.subRow) {
    tableOptions.getExpandedRowModel = getExpandedRowModel();
  }
  if (props.async) {
    tableOptions.pageCount = props.async.pageCount ?? -1;
    tableOptions.onPaginationChange = props.async.onPaginationChange;
    tableOptions.state = {
      ...(tableOptions.state || {}),
      pagination: props.async.pagination,
    };
    tableOptions.manualPagination = true;
  } else {
    tableOptions.getPaginationRowModel = getPaginationRowModel();
  }

  const table = useReactTable<T>(tableOptions);

  if (!render) return null;

  return (
    <TableContextProvider table={table} data={data}>
      <OptionsContext.Provider value={{ options, classes, async: props.async }}>
        <div className="overflow-x-auto">
          <Table id={props.id || ""}>
            <TableHeader
              setOrderBy={props.async?.setOrderBy}
              orderBy={props.async?.orderBy}
              headerGroups={table.getHeaderGroups()}
            />
            <TableBody error={error} loading={loading} />
          </Table>
        </div>
        <TableFooter />
      </OptionsContext.Provider>
    </TableContextProvider>
  );
}
