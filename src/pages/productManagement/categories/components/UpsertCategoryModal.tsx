import {
  Button,
  ColorPicker,
  DEFAULT_THEME,
  Modal,
  Select,
  TextInput,
} from "@mantine/core";
import { addCategory, updateCategory } from "../../../../api/category";

import type { Category } from "../../../../types/category";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import { useCategories } from "../../../../hooks/useCategories";
import { useEffect } from "react";
import { useForm } from "@mantine/form";
import { useProductManagement } from "../../context/useProductManagement";

interface UpsertCategoryModalProps {
  opened: boolean;
  close: () => void;
  category?: Category | null;
}

const UpsertCategoryModal = ({
  opened,
  close,
  category,
}: UpsertCategoryModalProps) => {
  const { companyData } = useAuth();
  const { setActiveCategoryId } = useProductManagement();

  const form = useForm({
    initialValues: {
      name: "",
      color: "",
      vatRate: "21",
    },

    validate: {
      name: (value) => (value ? null : "Name is required"),
    },
  });

  const { refetch } = useCategories(companyData?.id);

  const handleSubmit = async (values: typeof form.values) => {
    try {
      if (!companyData || !companyData.id) return;

      if (category && category.id) {
        await updateCategory({
          ...values,
          companyId: companyData.id,
          categoryId: category.id,
        });
      } else {
        const categoryId = await addCategory({
          ...values,
          companyId: companyData.id,
        });
        setActiveCategoryId(categoryId);
      }

      refetch();
      showNotification({
        title: "Success",
        message: `Category ${values.name} ${category ? "updated" : "created"}`,
        color: "green",
      });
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

  useEffect(() => {
    if (category) {
      form.setValues({
        name: category.name,
        color: category.color,
        vatRate: String(category.vatRate),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleClose}
        title={category ? "Edit category" : "Create category"}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            withAsterisk
            label="Name"
            placeholder="Naam"
            {...form.getInputProps("name")}
          />

          <Select
            label="BTW tarief"
            {...form.getInputProps("vatRate")}
            data={[
              {
                label: "21%",
                value: "21",
              },
              {
                label: "9%",
                value: "9",
              },
            ]}
          />

          <ColorPicker
            format="hex"
            withPicker={false}
            {...form.getInputProps("color")}
            swatches={[
              ...DEFAULT_THEME.colors.red.slice(0, 7),
              ...DEFAULT_THEME.colors.green.slice(0, 7),
              ...DEFAULT_THEME.colors.blue.slice(0, 7),
            ]}
          />

          <Button type="submit">
            {category ? "Update category" : "Create category"}
          </Button>
        </form>
      </Modal>
    </>
  );
};

export default UpsertCategoryModal;
