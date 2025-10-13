import { Button, Modal, NumberInput, TextInput } from "@mantine/core";
import { addTable, updateTable } from "../../../services/tables";

import type { Table } from "../../../types/table";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useEffect } from "react";
import { useForm } from "@mantine/form";

interface UpsertTableModalProps {
  opened: boolean;
  close: () => void;
  table?: Table | null;
}

const UpsertTableModal = ({ opened, close, table }: UpsertTableModalProps) => {
  const { companyData } = useAuth();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      capacity: 1,
    },
    validate: {
      name: (value) => (value ? null : "Name is required"),
    },
  });

  console.log("table in modal:", table);

  const handleSubmit = async (values: typeof form.values) => {
    try {
      const { name, capacity } = values;
      if (!companyData || !companyData.id) return;

      if (table && table.id) {
        await updateTable({
          name,
          capacity,
          companyId: companyData.id,
          tableId: table.id,
        });
      } else {
        await addTable({
          name,
          capacity,
          companyId: companyData.id,
        });
      }

      showNotification({
        title: "Success",
        message: `Table ${values.name} ${table ? "updated" : "created"}`,
        color: "green",
      });

      console.log(name, capacity);

      close();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  useEffect(() => {
    if (table) {
      form.setValues({
        name: table.name,
        capacity: table.capacity,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  const handleClose = () => {
    form.reset();
    close();
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleClose}
        title={table ? "Edit table" : "Create table"}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            withAsterisk
            label="Name"
            placeholder="Naam"
            {...form.getInputProps("name")}
          />

          <NumberInput
            label="Capacity"
            hideControls
            min={1}
            {...form.getInputProps("capacity")}
          />

          <Button type="submit">
            {table ? "Update table" : "Create table"}
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default UpsertTableModal;
