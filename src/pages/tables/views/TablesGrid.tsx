import type { Dispatch, SetStateAction } from "react";

import type { Table } from "../../../types/table";
import TableTile from "../components/TableTile";

interface TablesGridProps {
  filteredTables: Table[];
  setSelectedTable: Dispatch<SetStateAction<Table | null>>;
}

const TablesGrid = ({ filteredTables, setSelectedTable }: TablesGridProps) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4">
      {!!filteredTables?.length &&
        filteredTables.map((table: Table) => (
          <TableTile
            key={table.id}
            table={table}
            onEditClick={() => setSelectedTable(table)}
          />
        ))}
    </div>
  );
};

export default TablesGrid;
