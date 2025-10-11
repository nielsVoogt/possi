import { Button, Modal, Radio, TextInput } from "@mantine/core";

import { ROLES } from "../../../types/roles";
import { createInvite } from "../../../services/invite";
import { useAuth } from "../../../context/useAuth";
import { useForm } from "@mantine/form";

interface InviteEmployeeModalProps {
  opened: boolean;
  close: () => void;
}

const InviteEmployeeModal = ({ opened, close }: InviteEmployeeModalProps) => {
  const { companyData } = useAuth();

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

      alert(`Invite code created: ${inviteCode}`);
      close();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  return (
    <>
      <Modal opened={opened} onClose={close} title="Invite employee">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            withAsterisk
            label="Name"
            placeholder="Naam"
            {...form.getInputProps("name")}
          />

          <TextInput
            withAsterisk
            label="Email"
            placeholder="your@email.com"
            {...form.getInputProps("email")}
          />

          <Radio.Group name="Role" label="Role" {...form.getInputProps("role")}>
            <Radio value={ROLES.SERVICE} label="Service" />
            <Radio value={ROLES.KITCHEN} label="Kitchen" />
          </Radio.Group>

          <Button type="submit">sdd</Button>
        </form>
      </Modal>
    </>
  );
};

export default InviteEmployeeModal;
