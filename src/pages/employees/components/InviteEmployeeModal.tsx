import { Button, Modal, Radio, TextInput } from "@mantine/core";

import { ROLES } from "../../../constants/roles";
import { createInvite } from "../../../api/invite";
import { useAuth } from "../../../context/useAuth";
import { useEmployees } from "../../../hooks/useEmployees";
import { useForm } from "@mantine/form";
import { Resend } from "resend";

interface InviteEmployeeModalProps {
  opened: boolean;
  close: () => void;
}

const InviteEmployeeModal = ({ opened, close }: InviteEmployeeModalProps) => {
  const { companyData } = useAuth();
  const { refetch: refetchEmployees } = useEmployees();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      role: ROLES.SERVICE,
      email: "",
    },
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      name: (value) => (value ? null : "Name is required"),
    },
  });

  const handleClose = () => {
    setTimeout(() => form.reset(), 200);
    close();
  };

  const handleSubmit = async (values: typeof form.values) => {
    try {
      const { name, role, email } = values;
      if (!companyData || !companyData.id) return;

      const inviteCode = await createInvite({
        name,
        role,
        email,
        companyId: companyData.id,
      });

      const resend = new Resend(import.meta.env.VITE_RESEND_API_KEY);

      const { data, error } = await resend.emails.send({
        from: "POSSI <noreply@possi.dev>",
        to: [email],
        subject: "Hello World",
        html: `<strong>It works! ${inviteCode}</strong>`,
      });

      if (error) {
        return console.error({ error });
      }

      console.log({ data });

      refetchEmployees();
      close();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  return (
    <>
      <Modal opened={opened} onClose={close} title="Add employee" size={"sm"}>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <p className="mb-4 text-sm text-gray-300">
            Invite a new employee to your company. The employee will receive an
            email with a invitecode to set up their account.
          </p>
          <div className="space-y-4">
            <TextInput
              label="Full name"
              placeholder="Full name of employee"
              {...form.getInputProps("name")}
            />

            <TextInput
              label="Email"
              placeholder="employee@email.com"
              {...form.getInputProps("email")}
            />

            <Radio.Group
              {...form.getInputProps("role")}
              label="Role"
              name="Role"
              description="Select the role for this employee. The role defines the access level and permissions within the system."
            >
              <div className="flex flex-col gap-3 mt-3">
                <Radio
                  value={ROLES.SERVICE}
                  color="green"
                  label={
                    <>
                      <div className="text-sm!">Service personnel</div>
                      <div className="text-xs font-normal! text-white/50">
                        Access to service management only
                      </div>
                    </>
                  }
                />
                <Radio
                  value={ROLES.KITCHEN}
                  color="green"
                  label={
                    <>
                      <div className="text-sm!">Kitchen personnel</div>
                      <div className="text-xs font-normal! text-white/50">
                        Access to orderline management only
                      </div>
                    </>
                  }
                />
              </div>
            </Radio.Group>
          </div>
          <div className="flex justify-between p-6 mt-5 -m-6 border-t border-white/10">
            <Button
              color="rgba(255, 255, 255, 1)"
              className="font-normal"
              onClick={handleClose}
              variant="light"
              type="button"
            >
              Cancel
            </Button>

            <Button type="submit" variant="primary">
              Send invite
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default InviteEmployeeModal;
