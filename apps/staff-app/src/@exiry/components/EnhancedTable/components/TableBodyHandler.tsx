import { useTableContext } from "../context/TableContext";
import ErrorComponent from "./bodies/Error";
import LoadingComponent from "./bodies/Loading";
import NoDataComponent from "./bodies/NoData";
import TableRows from "./bodies/TableRows";

interface Props {
  loading: boolean;
  error: boolean;
}

function TableBodyHandler(props: Props) {
  const { colNumber, data } = useTableContext();
  const { loading, error } = props;

  if (loading) return <LoadingComponent />;

  if (error || !Array.isArray(data))
    return <ErrorComponent colNumber={colNumber} />;

  if (data.length === 0) return <NoDataComponent colNumber={colNumber} />;

  return <TableRows />;
}

function Wrapper(props: Props) {
  return (
    <tbody>
      <TableBodyHandler {...props} />
    </tbody>
  );
}

export default Wrapper;
