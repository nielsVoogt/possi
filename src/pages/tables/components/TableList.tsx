import { LoadingOverlay } from "@mantine/core";
import type { Table } from "../../../types/table";
import { deleteTable } from "../../../services/tables";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import useTables from "../hooks/useTables";

const TableList = ({
  onTableSelect,
}: {
  onTableSelect: (_: Table) => void;
}) => {
  const { tables, loading } = useTables();
  const { companyData } = useAuth();

  const handleOnEditTableClick =
    (table: Table) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      console.log("table clicked:", table);
      onTableSelect(table);
    };

  const handleOnDeleteTableClick =
    (table: Table) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();

      modals.openConfirmModal({
        title: "Please confirm your action",
        children: (
          <>
            Are you sure you want to delete this table? This action is
            irreversible.
          </>
        ),
        labels: { confirm: "Confirm", cancel: "Cancel" },
        onCancel: () => console.log("Cancel"),
        onConfirm: async () => {
          if (!companyData || !companyData.id || !table.id) return;

          await deleteTable({
            companyId: companyData?.id,
            tableId: table.id,
          });
          showNotification({
            title: "Success",
            message: `Table deleted`,
            color: "green",
          });
        },
      });
    };

  return (
    <div>
      <h1>Tables:</h1>
      <LoadingOverlay visible={loading} />

      {tables.map((table: Table) => (
        <div key={table.id}>
          <div>{table.name}</div>
          <div>{table.capacity}</div>
          <button onClick={handleOnEditTableClick(table)}>Edit</button>
          <button onClick={handleOnDeleteTableClick(table)}>Delete?</button>
        </div>
      ))}
    </div>
  );
};

export default TableList;
