import type { Table } from "../../../types/table";
import { deleteTable } from "../../../api/tables";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useTables } from "../../../hooks/useTables";

const useDeleteTable = () => {
  const { companyData } = useAuth();
  const { refetch: refetchTables } = useTables();

  const handleDeleteTable = (table: Table) => {
    modals.openConfirmModal({
      title: (
        <div className="text-lg font-semibold">Delete table {table.name}</div>
      ),
      children: (
        <div className="text-sm">
          Are you sure you want to delete this table? This action is
          irreversible.
        </div>
      ),
      padding: "lg",
      labels: { confirm: "Yes, delete this table", cancel: "Cancel" },
      confirmProps: { color: "red" },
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

  return { handleDeleteTable };
};

export default useDeleteTable;
