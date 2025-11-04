import type { Dispatch, SetStateAction } from "react";

import type { Table } from "../../../types/table";
import { type DataTableColumn, DataTable } from "mantine-datatable";
import ContextActionButton from "../../../components/buttons/ContextActionButton";
import useDeleteTable from "../hooks/useDeleteTable";

interface TablesTableProps {
  filteredTables: Table[];
  setSelectedTable: Dispatch<SetStateAction<Table | null>>;
}

const TablesTable = ({
  filteredTables,
  setSelectedTable,
}: TablesTableProps) => {
  const { handleDeleteTable } = useDeleteTable();

  const columns: DataTableColumn<Table>[] = [
    { accessor: "name", title: "Name", width: "25%" },
    { accessor: "capacity", title: "Capacity", width: "25%" },
    { accessor: "orderId", title: "Open order", width: "25%" },
    {
      accessor: "",
      textAlign: "right",
      render: (table: Table) => (
        <div className="flex items-center justify-end gap-4">
          <ContextActionButton
            variant={"EDIT"}
            label={"Edit"}
            onClick={() => setSelectedTable(table)}
          />
          <ContextActionButton
            variant={"DELETE"}
            label={"Delete"}
            onClick={() => handleDeleteTable(table)}
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        withTableBorder
        borderRadius="md"
        striped
        highlightOnHover
        records={filteredTables || []}
        columns={columns}
      />
    </>
  );
};

export default TablesTable;
