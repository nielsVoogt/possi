import { Button, LoadingOverlay, Modal, Radio, TextInput } from "@mantine/core";
import { useEffect, useState } from "react";

import type { Employee } from "../../../types/employee";
import { ROLES } from "../../../constants/roles";
import type { Role } from "../../../types/role";
import { showNotification } from "@mantine/notifications";
import { updateEmployee } from "../../../api/employees";
import { useAuth } from "../../../context/useAuth";
import { useEmployees } from "../../../hooks/useEmployees";
import { useForm } from "@mantine/form";

interface UpsertEmployeeModalProps {
  opened: boolean;
  close: () => void;
  employee: Employee | null;
}

const UpsertEmployeeModal = ({
  opened,
  close,
  employee,
}: UpsertEmployeeModalProps) => {
  const { companyData } = useAuth();
  const { refetch: refetchEmployees } = useEmployees();
  const [loading, setLoading] = useState(false);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      role: "",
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
      if (!companyData || !companyData.id || !employee?.id) return;

      setLoading(true);

      await updateEmployee({
        employee: {
          id: employee.id,
          name,
          email,
          role: role as Role,
        },
        companyId: companyData.id,
      });

      refetchEmployees();

      showNotification({
        title: "Employee updated",
        message: `Employee ${name} has been updated successfully.`,
        color: "green",
      });

      close();
    } catch (err) {
      // @TODO: add notification
      console.log("Something went wrong:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (employee) {
      console.log(ROLES[employee?.role]);

      form.setValues({
        name: employee.name,
        email: employee.email,
        role: ROLES[employee.role],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [employee]);

  return (
    <Modal
      opened={opened}
      onClose={close}
      title="Edit employee"
      size={"sm"}
      className="relative"
    >
      <LoadingOverlay visible={loading} />
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <p className="mb-4 text-sm text-gray-300">
          Update the details of the employee.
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

          {employee?.role !== ROLES.ADMIN && (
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
          )}
        </div>
        <div className="flex justify-between p-6 mt-5 -m-6 border-t border-white/10">
          <Button
            color="rgba(255, 255, 255, 1)"
            className="font-normal"
            onClick={close}
            variant="light"
            type="button"
          >
            Cancel
          </Button>

          <Button type="submit" variant="primary">
            Update employee
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpsertEmployeeModal;
