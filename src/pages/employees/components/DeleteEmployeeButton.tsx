import ContextActionButton from "../../../components/buttons/ContextActionButton";
import type { Employee } from "../../../types/employee";
import { deleteEmployee } from "../../../api/employees";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useEmployees } from "../../../hooks/useEmployees";

const DeleteEmployeeButton = ({ employee }: { employee: Employee }) => {
  const { companyData } = useAuth();
  const { refetch: refetchEmployees } = useEmployees();

  const handleOnDeleteClick = () => {
    modals.openConfirmModal({
      title: (
        <div className="text-lg font-semibold">Delete {employee.name}</div>
      ),
      children: (
        <div className="text-sm">
          Are you sure you want to delete this employee? This action is
          irreversible.
        </div>
      ),
      padding: "lg",
      labels: { confirm: "Yes, delete this employee", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: async () => {
        if (!companyData || !companyData.id || !employee.email || !employee.id)
          return;

        await deleteEmployee({
          companyId: companyData?.id,
          email: employee.email,
          employeeId: employee.id,
        });

        refetchEmployees();

        showNotification({
          title: "Success",
          message: `Employee ${employee.name} deleted`,
          color: "green",
        });
      },
    });
  };

  return (
    <ContextActionButton
      disabled={employee.role === "ADMIN"}
      variant="DELETE"
      onClick={handleOnDeleteClick}
      label="Delete"
    />
  );
};

export default DeleteEmployeeButton;
