import {
  Button,
  ColorPicker,
  InputWrapper,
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
import { useProductManagementStore } from "../../store/productManagementStore";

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
  const { setActiveCategoryId } = useProductManagementStore();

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

  const { refetch } = useCategories();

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
        classNames={{
          header: "mb-5 py-4 border-b border-white/10",
          title: "font-medium uppercase",
        }}
        radius={"lg"}
        withOverlay
        centered
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <div className="space-y-2">
            <TextInput
              {...form.getInputProps("name")}
              placeholder="Naam"
              withAsterisk
              label="Name"
            />

            {/* @TODO: UPDATE THE VAT RATES OF ALL AFFECTED ITEMS */}
            {/* {/* @TODO: VATRATE SHOULD BE MANAGABLE IN SETTINGS */}

            <Select
              label="VAT"
              description="Select the VAT rate for this category, all products in this category will inherit this rate"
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

            <InputWrapper
              label="Color"
              description="Choose a color for the category"
            >
              <ColorPicker
                classNames={{
                  wrapper: "w-full",
                  swatches: "grid grid-cols-10 gap-1",
                  swatch: "aspect-square",
                }}
                format="hex"
                withPicker={false}
                {...form.getInputProps("color")}
                swatches={[
                  "#f65356",
                  "#fb8066",
                  "#fea671",
                  "#fec979",
                  "#feea80",
                  "#d7e586",
                  "#a5de94",
                  "#5daad8",
                  "#8187c7",
                  "#c56bba",
                ]}
              />
            </InputWrapper>
          </div>

          <div className="flex justify-between p-6 mt-5 -m-6 border-t border-white/10">
            <Button
              variant="light"
              color="rgba(255, 255, 255, 1)"
              className="font-normal"
              onClick={handleClose}
              type="button"
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {category ? "Update category" : "Create category"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default UpsertCategoryModal;
