import { LoadingOverlay } from "@mantine/core";
import type { Table } from "../../../types/table";
import { deleteTable } from "../../../api/tables";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useTables } from "../../../hooks/useTables";

const TableList = ({
  onTableSelect,
}: {
  onTableSelect: (_: Table) => void;
}) => {
  const { companyData } = useAuth();
  const { data: tables, isLoading } = useTables(companyData?.id);

  const handleOnEditTableClick =
    (table: Table) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onTableSelect(table);
    };

  return (
    <div>
      <h1>Tables:</h1>
      <LoadingOverlay visible={isLoading} />

      {tables?.map((table: Table) => (
        <div key={table.id}>
          <div>{table.name}</div>
          <div>{table.capacity}</div>
          <button onClick={handleOnEditTableClick(table)}>Edit</button>
          <DeleteTableButton table={table} />
        </div>
      ))}
    </div>
  );
};

const DeleteTableButton = ({ table }: { table: Table }) => {
  const { companyData } = useAuth();
  const { refetch: refetchTables } = useTables(companyData?.id);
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
        onConfirm: async () => {
          if (!companyData || !companyData.id || !table.id) return;

          await deleteTable({
            companyId: companyData?.id,
            tableId: table.id,
          });

          refetchTables();

          showNotification({
            title: "Success",
            message: `Table deleted`,
            color: "green",
          });
        },
      });
    };

  return <button onClick={handleOnDeleteTableClick(table)}>Delete</button>;
};

export default TableList;
