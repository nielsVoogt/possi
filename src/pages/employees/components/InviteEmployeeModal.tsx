import { Button, LoadingOverlay, Modal, Radio, TextInput } from "@mantine/core";

import { ROLES } from "../../../constants/roles";
import { createInvite } from "../../../api/invite";
import { fillTemplate } from "../../../emails/utils/fillTemplate";
import inviteEmployeeEmailTemplate from "../../../emails/html/welcome-employee.html?raw";
import { useAuth } from "../../../context/useAuth";
import { useEmployees } from "../../../hooks/useEmployees";
import { useForm } from "@mantine/form";
import { useState } from "react";

interface InviteEmployeeModalProps {
  opened: boolean;
  close: () => void;
}

const InviteEmployeeModal = ({ opened, close }: InviteEmployeeModalProps) => {
  const { companyData } = useAuth();
  const { refetch: refetchEmployees } = useEmployees();
  const [loading, setLoading] = useState(false);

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

      setLoading(true);

      const inviteCode = await createInvite({
        name,
        role,
        email,
        company: {
          id: companyData.id,
          companyName: companyData.companyName,
        },
      });

      await fetch(import.meta.env.VITE_API_URL + "send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          from: "Possi <support@nielsvoogt.nl>",
          to: email,
          subject: `You're invited to join ${companyData.companyName} on Possi`,
          html: fillTemplate(inviteEmployeeEmailTemplate, {
            inviteCode,
            userName: name,
            companyName: companyData.companyName,
            timestamp: new Date().toLocaleString("nl-NL"),
          }),
        }),
      });

      refetchEmployees();
      close();
    } catch (err) {
      // @TODO: add notification
      console.log("Something went wrong:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal opened={opened} onClose={close} title="Add employee" size={"sm"}>
        <LoadingOverlay visible={loading} />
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
