import ContextActionButton from "../../../components/buttons/ContextActionButton";
import type { Employee } from "../../../types/employee";
import { modals } from "@mantine/modals";
import sendInviteEmail from "../utils/sendInviteEmail";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";

const ResendInviteEmailButton = ({ employee }: { employee: Employee }) => {
  const { companyData } = useAuth();

  const handleOnResendEmailClick = () => {
    modals.openConfirmModal({
      title: (
        <div className="text-lg font-semibold">
          Resend invite to {employee.name}
        </div>
      ),
      children: (
        <div className="text-sm">
          Are you sure you want to resend the invite email to{" "}
          <strong>{employee.email}</strong>?
        </div>
      ),

      padding: "lg",
      labels: { confirm: "Resend", cancel: "Cancel" },
      confirmProps: { variant: "primary" },
      onConfirm: async () => {
        try {
          if (!employee.inviteCode) {
            throw new Error("Employee does not have an invite code");
          }

          await sendInviteEmail({
            to: employee.email,
            inviteCode: employee.inviteCode,
            userName: employee.name,
            companyName: companyData?.companyName ?? "",
          });

          showNotification({
            title: "Invite resent",
            message: `The invite email has been resent to ${employee.email}.`,
            color: "green",
          });
        } catch (error) {
          showNotification({
            title: "Error",
            message: `Failed to resend invite email: ${error}`,
            color: "red",
          });
        }
      },
    });
  };

  return (
    <ContextActionButton
      variant="MAIL"
      onClick={handleOnResendEmailClick}
      label="Resend invite"
    />
  );
};

export default ResendInviteEmailButton;
