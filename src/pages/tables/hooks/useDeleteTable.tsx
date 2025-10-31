import type { Table } from "../../../types/table";
import { deleteTable } from "../../../api/tables";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useTables } from "../../../hooks/useTables";

const useDeleteTable = () => {
  const { companyData } = useAuth();
  const { refetch: refetchTables } = useTables();

  // @TODO: looks like doodoo atm, make it prettier later

  const handleDeleteTable = (table: Table) => {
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

  return { handleDeleteTable };
};

export default useDeleteTable;
