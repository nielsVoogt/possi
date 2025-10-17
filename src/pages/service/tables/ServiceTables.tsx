import { LoadingOverlay } from "@mantine/core";
import type { Table } from "../../../types/table";
import { useServiceStore } from "../store/serviceStore";
import useServiceTables from "../hooks/useServiceTables";

const ServiceTables = () => {
  const { tables, isLoading } = useServiceTables();
  const selectedTable = useServiceStore((state) => state.selectedTable);
  const setSelectedTable = useServiceStore((state) => state.setSelectedTable);

  return (
    <div>
      <LoadingOverlay visible={isLoading} />

      {tables?.map((table: Table) => (
        <div
          key={table.id}
          onClick={() => setSelectedTable(table)}
          className={
            table?.id === selectedTable?.id ? "bg-green-500" : "bg-gray-200"
          }
        >
          <div>{table.name}</div>
          <div>{table.capacity}</div>
        </div>
      ))}
    </div>
  );
};

export default ServiceTables;
