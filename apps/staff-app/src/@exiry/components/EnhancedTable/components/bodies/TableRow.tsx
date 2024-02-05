import { Collapse, createStyles } from "@mantine/core";
import { flexRender, Row as RowType } from "@tanstack/react-table";
import clsx from "clsx";
import { useOptions } from "../../context/OptionsContext";

const useRowStyles = createStyles({
  root: {
    "& > *": {
      borderBottom: "unset",
    },
  },
});

interface Props {
  row: RowType<Record<string | number | symbol, unknown>>;
}

function Row({ row }: Props) {
  const { classes } = useRowStyles();
  const { classes: pClasses, options } = useOptions();

  const hasSubRow = typeof options.subRow === "function";

  return (
    <>
      <tr className={clsx({ [classes.root]: hasSubRow })}>
        {row.getVisibleCells().map((cell) => (
          <td key={cell.id} className={clsx(pClasses.cell)}>
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
      {hasSubRow && (
        <tr>
          <td
            style={{ paddingBottom: 0, paddingTop: 0 }}
            colSpan={row.getVisibleCells().length}
          >
            <Collapse in={row.getIsExpanded()}>{options.subRow(row)}</Collapse>
          </td>
        </tr>
      )}
    </>
  );
}

export default Row;
