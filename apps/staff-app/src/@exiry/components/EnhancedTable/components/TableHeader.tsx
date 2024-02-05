import { Center, createStyles, Text, UnstyledButton } from "@mantine/core";
import {
  IconChevronDown,
  IconChevronUp,
  IconSelector,
} from "@tabler/icons-react";
import { flexRender, HeaderGroup } from "@tanstack/react-table";
import clsx from "clsx";
import {
  DetailedHTMLProps,
  Dispatch,
  SetStateAction,
  ThHTMLAttributes,
} from "react";
import { useOptions } from "../context/OptionsContext";

const useStyles = createStyles((theme) => ({
  th: {
    padding: "0 !important",
  },
  control: {
    width: "100%",
    height: "100%",
    padding: `${theme.spacing.xs} ${theme.spacing.md}`,
    "&:hover": {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[6]
          : theme.colors.gray[0],
    },
  },
  icon: {
    width: 21,
    height: 21,
    borderRadius: 21,
  },
}));

interface ThProps
  extends DetailedHTMLProps<
    ThHTMLAttributes<HTMLTableCellElement>,
    HTMLTableCellElement
  > {
  children: React.ReactNode;
  colSpan?: number;
  className?: string;
  reversed: boolean;
  sorted: boolean;
  onSort: (event: unknown) => void;
}

function Th(props: ThProps) {
  const { children, reversed, sorted, onSort, ...o } = props;
  const { classes } = useStyles();
  const Icon = sorted
    ? reversed
      ? IconChevronUp
      : IconChevronDown
    : IconSelector;
  return (
    <th {...o} className={clsx(classes.th, props.className)}>
      <UnstyledButton
        onClick={onSort}
        className={clsx(classes.control, "transition-colors")}
      >
        <div className="w-full flex items-center justify-between">
          <Text weight={500} size="sm">
            {children}
          </Text>
          <Center className={classes.icon}>
            <Icon size={14} stroke={1.5} />
          </Center>
        </div>
      </UnstyledButton>
    </th>
  );
}

interface Props<T extends object> {
  headerGroups: HeaderGroup<T>[];
  setOrderBy: Dispatch<SetStateAction<unknown>>;
  orderBy: unknown;
}

function TableHeader<T extends object>(props: Props<T>) {
  const { headerGroups, orderBy, setOrderBy } = props;
  const { classes } = useOptions();
  return (
    <thead
      className={clsx(classes.header?.root || "border-t border-gray-200 ")}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className={clsx(classes.row)}>
          {headerGroup.headers.map((header) => {
            const render = flexRender(
              header.column.columnDef.header,
              header.getContext()
            );
            const size = header.getSize();
            const canSort = header.column.getCanSort();

            if (header.isPlaceholder || !canSort) {
              return (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  className={clsx(classes.header?.cell)}
                  style={{ width: `${size}px` }}
                >
                  <Text weight={500} size="sm">
                    {render}
                  </Text>
                </th>
              );
            }
            return (
              <Th
                key={header.id}
                colSpan={header.colSpan}
                className={clsx(classes.header?.cell)}
                style={{ width: size === 150 ? "auto" : `${size}px` }}
                reversed={orderBy?.[header.id] === "Asc"}
                sorted={!!orderBy?.[header.id]}
                onSort={(ev) => {
                  if (typeof setOrderBy === "function" && orderBy) {
                    const colName = header.id;
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore
                    // TODO will be removed
                    const _order = { ...orderBy };
                    if (orderBy[colName] === "Asc") {
                      _order[colName] = "Desc";
                    } else if (orderBy[colName] === "Desc") {
                      delete _order[colName];
                    } else {
                      _order[colName] = "Asc";
                    }
                    setOrderBy(_order);
                  } else {
                    return header.column.getToggleSortingHandler()(ev);
                  }
                }}
              >
                {render}
              </Th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
}

export default TableHeader;
