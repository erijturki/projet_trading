import { useTableContext } from "../../context/TableContext";
import TableRow from "./TableRow";

function TableRows() {
  const { table } = useTableContext();
  const rows = table.getRowModel().rows;

  return (
    <>
      {rows.map((row, i) => (
        <TableRow key={i} row={row} />
      ))}
    </>
  );
}

export default TableRows;
