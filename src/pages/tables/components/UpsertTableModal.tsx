import {
  Button,
  InputWrapper,
  Modal,
  NumberInput,
  TextInput,
} from "@mantine/core";
import { createTable, updateTable } from "../../../api/tables";

import LocationInput from "./LocationInput";
import type { Table } from "../../../types/table";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useEffect } from "react";
import { useForm } from "@mantine/form";
import { useTables } from "../../../hooks/useTables";

interface UpsertTableModalProps {
  opened: boolean;
  close: () => void;
  table?: Table | null;
}

const UpsertTableModal = ({ opened, close, table }: UpsertTableModalProps) => {
  const { companyData } = useAuth();
  const { refetch: refetchTables } = useTables();

  const form = useForm<UpsertTableFormValues>({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      location: "",
      capacity: "",
    },
    validate: {
      name: (value) => (value ? null : "Name is required"),
      capacity: (value) => {
        if (!value) return "Capacity is required";
        if (isNaN(Number(value))) return "Capacity must be a number";
        if (Number(value) <= 0) return "Capacity must be greater than 0";
        return null;
      },
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      const { name, capacity, location } = values;
      if (!companyData || !companyData.id) return;

      if (table && table.id) {
        await updateTable({
          companyId: companyData.id,
          table: {
            name,
            location,
            capacity: Number(capacity),
            id: table.id,
          },
        });
      } else {
        await createTable({
          companyId: companyData.id,
          table: {
            name,
            location,
            capacity: Number(capacity),
          },
        });
      }

      showNotification({
        title: "Success",
        message: `Table ${values.name} ${table ? "updated" : "created"}`,
        color: "green",
      });

      refetchTables();
      handleClose();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  useEffect(() => {
    if (table) {
      form.setValues({
        name: table.name,
        location: table.location,
        capacity: table.capacity.toString(),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  const handleClose = () => {
    setTimeout(() => form.reset(), 200);
    close();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={table ? "Edit table" : "Add a table"}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <div className="space-y-3">
          <TextInput
            {...form.getInputProps("name")}
            placeholder="E.G. Patio Table 1"
            label="Name"
          />

          {/* <TextInput
            {...form.getInputProps("location")}
            placeholder="E.G. Bar, Patio"
            label="Location"
          /> */}

          <InputWrapper label="Location" error={form.errors.location}>
            <LocationInput form={form} />
          </InputWrapper>

          <NumberInput
            {...form.getInputProps("capacity")}
            className="max-w-21"
            label="Capacity"
            placeholder="0"
            min={1}
          />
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
            {table ? "Update table" : "Create table"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpsertTableModal;

export interface UpsertTableFormValues {
  name: string;
  location: string;
  capacity: string;
}
