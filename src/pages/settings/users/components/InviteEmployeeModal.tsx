import { Button, Modal, Radio, TextInput } from "@mantine/core";
import {
  createInvite,
  fetchCompanyEmployees,
} from "../../../../services/company";

import { ROLES } from "../../../../types/roles";
import { useAuth } from "../../../../context/useAuth";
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
    },

    validate: {
      name: (value) => (value ? null : "Name is required"),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      const { name, role } = values;
      if (!companyData || !companyData.id) return;

      const inviteCode = await createInvite({
        name,
        role,
        companyId: companyData.id,
      });

      alert(`Invite code created: ${inviteCode}`);

      await fetchCompanyEmployees(companyData.id);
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

          <Radio.Group name="Role" label="Role" {...form.getInputProps("role")}>
            <Radio value={ROLES.KITCHEN} label="Kitchen" />
            <Radio value={ROLES.SERVICE} label="Service" />
          </Radio.Group>

          <Button type="submit">sdd</Button>
        </form>
      </Modal>
    </>
  );
};

export default InviteEmployeeModal;
