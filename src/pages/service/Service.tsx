import AvailableTables from "./components/AvailableTables";
import type { Table } from "../../types/table";
import TableOrder from "./components/TableOrder";
import { useState } from "react";

const Service = () => {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  return (
    <div>
      <h1>Service Page</h1>
      {!selectedTable ? (
        <AvailableTables
          selectedTable={selectedTable}
          setSelectedTable={setSelectedTable}
        />
      ) : (
        <TableOrder selectedTable={selectedTable} />
      )}
    </div>
  );
};
export default Service;
