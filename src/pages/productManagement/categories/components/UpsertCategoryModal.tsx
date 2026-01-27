import {
  Button,
  Checkbox,
  ColorPicker,
  InputWrapper,
  Modal,
  Select,
  TextInput,
} from "@mantine/core";
import { createCategory, updateCategory } from "../../../../api/category";
import { isNotEmpty, useForm } from "@mantine/form";

import type { Category } from "../../../../types/category";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import { useCategories } from "../../../../hooks/useCategories";
import { useEffect } from "react";
import { useProductManagementStore } from "../../store/productManagementStore";
import useProductsByCategory from "../../hooks/useProductsByCategory";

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
  const { refetch: refetchProductsByCategory } = useProductsByCategory();
  const { refetch } = useCategories();

  const form = useForm({
    initialValues: {
      name: "",
      color: "",
      vatRate: "21",
      isDrinksCategory: false,
    },
    validate: {
      name: (value) => (value ? null : "Name is required"),
      vatRate: isNotEmpty("VAT rate is required"),
      color: isNotEmpty("Color is required"),
    },
  });

  const refetchAndClose = (message: string) => {
    refetch();
    showNotification({
      title: "Success",
      message,
      color: "green",
    });

    handleClose();
  };

  const handleSubmit = async (values: typeof form.values) => {
    try {
      if (!companyData || !companyData.id) return;

      const isExistingCategory = category && category.id;
      const vatRateChanged =
        isExistingCategory && category.vatRate !== Number(form.values.vatRate);

      if (!isExistingCategory) {
        const categoryId = await createCategory({
          category: {
            ...values,
            vatRate: Number(values.vatRate),
          },
          companyId: companyData.id,
        });
        setActiveCategoryId(categoryId);
        refetchAndClose(`Category ${values.name} created`);
        return;
      }

      if (!vatRateChanged) {
        await updateCategory({
          category: {
            id: category.id!,
            ...values,
            vatRate: Number(values.vatRate),
          },
          companyId: companyData.id!,
        });
        refetchAndClose(`Category ${values.name} updated`);
        return;
      }

      // The vat rate has changed, we need to update all products in this category
      modals.openConfirmModal({
        title: <div className="text-lg font-semibold">Vat changed</div>,
        children: (
          <div className="text-sm">
            The VAT rate for this category has changed. This will update the VAT
            rate for all products in this category. Are you sure you want to
            proceed with changing the VAT rate for all products in this
            category?
          </div>
        ),
        padding: "lg",
        labels: {
          confirm: "Update category and products",
          cancel: "Cancel",
        },
        confirmProps: { variant: "primary" },
        onConfirm: async () => {
          await updateCategory({
            category: {
              id: category.id!,
              ...values,
              vatRate: Number(values.vatRate),
            },
            companyId: companyData.id!,
            updateCategoryProductsVatRate: true,
          });
          refetchProductsByCategory();
          refetchAndClose(`Category ${values.name} updated`);
          return;
        },
        onCancel: () => {
          return;
        },
        closeOnCancel: true,
      });
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  const handleClose = () => {
    setTimeout(() => form.reset(), 200);
    close();
  };

  useEffect(() => {
    if (category) {
      form.setValues({
        name: category.name,
        color: category.color,
        vatRate: String(category.vatRate),
        isDrinksCategory: category.isDrinksCategory || false,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleClose}
        title={category ? "Edit category" : "Add category"}
      >
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <div className="space-y-3">
            <TextInput
              {...form.getInputProps("name")}
              placeholder="E.G. Beverages"
              label="Category name"
            />

            {/* @TODO: UPDATE THE VAT RATES OF ALL AFFECTED ITEMS */}
            {/* {/* @TODO: VATRATE SHOULD BE MANAGABLE IN SETTINGS */}

            <Select
              label="VAT"
              description="Select the VAT rate for this category, all products in this category will inherit this rate"
              {...form.getInputProps("vatRate")}
              allowDeselect={false}
              data={vatRates}
            />

            <InputWrapper
              label="Color"
              description="Choose a color for the category"
              classNames={{ error: "mt-1" }}
              error={form.errors.color}
            >
              <ColorPicker
                classNames={{
                  swatches: "grid grid-cols-10 gap-1",
                  swatch: "aspect-square",
                  wrapper: "w-full",
                }}
                format="hex"
                withPicker={false}
                {...form.getInputProps("color")}
                swatches={swatches}
              />
            </InputWrapper>

            <InputWrapper
              label="Set as drinks category"
              classNames={{ error: "mt-1" }}
              error={form.errors.isDrinksCategory}
            >
              <Checkbox
                {...form.getInputProps("isDrinksCategory", {
                  type: "checkbox",
                })}
                label={
                  <div className="text-xs font-normal! text-white/50">
                    Automatically group these products under "Drinks" when
                    adding items to an order.
                  </div>
                }
                color={"yellow"}
                onChange={(event) =>
                  form.setFieldValue(
                    "isDrinksCategory",
                    event.currentTarget.checked,
                  )
                }
              />
            </InputWrapper>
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
            <Button type="submit" variant="primary" disabled={!form.isValid()}>
              {category ? "Update category" : "Create category"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default UpsertCategoryModal;

const vatRates = [
  {
    label: "21%",
    value: "21",
  },
  {
    label: "9%",
    value: "9",
  },
];

const swatches = [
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
];
