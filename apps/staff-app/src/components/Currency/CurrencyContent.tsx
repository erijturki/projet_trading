import { Card } from "@mantine/core";
import CurrencyTable from "./CurrencyTable";

function List() {
  return (
    <>
      <Card padding="sm" className="overflow-visible">
        <CurrencyTable />
      </Card>
    </>
  );
}

export default List;
