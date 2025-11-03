import { Button, Modal, Radio, TextInput } from "@mantine/core";

import { ROLES } from "../../../types/roles";
import { createInvite } from "../../../api/invite";
import { useAuth } from "../../../context/useAuth";
import { useEmployees } from "../../../hooks/useEmployees";
import { useForm } from "@mantine/form";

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

      await createInvite({
        name,
        role,
        email,
        companyId: companyData.id,
      });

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
              name="Role"
              label="Role"
              {...form.getInputProps("role")}
            >
              <Radio value={ROLES.SERVICE} label="Service" />
              <Radio value={ROLES.KITCHEN} label="Kitchen" />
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
