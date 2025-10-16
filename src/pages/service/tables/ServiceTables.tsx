import { LoadingOverlay } from "@mantine/core";
import type { Table } from "../../../types/table";
import useServiceTables from "./hooks/useServiceTables";

const ServiceTables = () => {
  const { tables, isLoading } = useServiceTables();

  return (
    <div>
      <LoadingOverlay visible={isLoading} />

      {tables?.map((table: Table) => (
        <div key={table.id}>
          <div>{table.name}</div>
          <div>{table.capacity}</div>
        </div>
      ))}
    </div>
  );
};

export default ServiceTables;
