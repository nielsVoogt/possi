import { Button, Modal, TextInput } from "@mantine/core";

import type { Product } from "../../../../types/product";
import { useForm } from "@mantine/form";
import { useProductManagement } from "../../context/useProductManagement";

interface UpsertProductModalProps {
  opened: boolean;
  close: () => void;
  product?: Product | null;
}

const UpsertProductModal = ({
  opened,
  close,
  product,
}: UpsertProductModalProps) => {
  const { activeCategoryId } = useProductManagement();

  console.log("activeCategoryId", activeCategoryId);

  const form = useForm({
    initialValues: {
      name: "",
    },

    validate: {
      name: (value) => (value ? null : "Name is required"),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      console.log("values", values);
      form.reset();
      close();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  const handleClose = () => {
    form.reset();
    close();
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleClose}
        title={product ? "Edit product" : "Create product"}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            withAsterisk
            label="Name"
            placeholder="Naam"
            {...form.getInputProps("name")}
          />

          <Button type="submit">
            {product ? "Update product" : "Create product"}
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default UpsertProductModal;
