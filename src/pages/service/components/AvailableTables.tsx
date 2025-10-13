import type { Dispatch, SetStateAction } from "react";

import { LoadingOverlay } from "@mantine/core";
import type { Table } from "../../../types/table";
import useTables from "../../tables/hooks/useTables";

const AvailableTables = ({
  selectedTable,
  setSelectedTable,
}: {
  selectedTable: Table | null;
  setSelectedTable: Dispatch<SetStateAction<Table | null>>;
}) => {
  const { tables, loading } = useTables();

  return (
    <div>
      <h1>AvailableTables</h1>
      <LoadingOverlay visible={loading} />
      {tables.map((table: Table) => (
        <button key={table.id} onClick={() => setSelectedTable(table)}>
          {table.name} - {table.capacity}
          {selectedTable?.id === table.id ? " (Selected)" : ""}
        </button>
      ))}
    </div>
  );
};

export default AvailableTables;
