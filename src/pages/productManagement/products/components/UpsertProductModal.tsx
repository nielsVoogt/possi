import {
  Button,
  Input,
  Modal,
  Switch,
  TextInput,
  Textarea,
} from "@mantine/core";
import { addProduct, updateProduct } from "../../../../api/products";

import AllergensMultiselect from "./AllergensMultiselect";
import type { Category } from "../../../../types/category";
import PriceInput from "./PriceInput";
import type { Product } from "../../../../types/product";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import { useCategories } from "../../../../hooks/useCategories";
import { useEffect } from "react";
import { useForm } from "@mantine/form";
import useProductsByCategory from "../../hooks/useProductsByCategory";

interface UpsertProductModalProps {
  opened: boolean;
  close: () => void;
  product?: Product | null;
  activeCategory?: Category | null;
}

function formValues(product?: Product): UpsertProductFormValues {
  return {
    name: product ? product.name : "",
    price: product ? String(product.price) : "",
    allergens: product ? product.allergens : [],
    description: product ? product.description || "" : "",
    isOrderable: product ? product.isOrderable : true,
  };
}

const UpsertProductModal = ({
  opened,
  close,
  product,
  activeCategory,
}: UpsertProductModalProps) => {
  const { companyData } = useAuth();
  const { refetch: refetchProducts } = useProductsByCategory();
  const { refetch: refetchCategories } = useCategories();

  const form = useForm<UpsertProductFormValues>({
    mode: "uncontrolled",
    initialValues: formValues(),

    validate: {
      name: (value) => (value ? null : "Name is required"),
    },
  });

  console.log(product?.isOrderable, form.values.isOrderable);

  const handleSubmit = async (values: typeof form.values) => {
    try {
      if (
        !activeCategory ||
        !activeCategory.id ||
        !companyData ||
        !companyData.id
      )
        return;

      const { name, price, allergens, description, isOrderable } = values;

      const payload = {
        name,
        price,
        allergens,
        description,
        isOrderable,
        categoryId: activeCategory.id,
        companyId: companyData.id,
        vatRate: activeCategory?.vatRate,
      };

      if (product && product.id) {
        await updateProduct({
          productId: product.id,
          ...payload,
        });
      } else {
        await addProduct(payload);
      }

      refetchProducts();
      refetchCategories();

      showNotification({
        title: "Success",
        message: `Product ${values.name} ${product ? "updated" : "created"}`,
        color: "green",
      });

      handleClose();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  useEffect(() => {
    if (product) {
      form.setValues(formValues(product));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const handleClose = () => {
    setTimeout(() => form.reset(), 200);
    close();
  };

  return (
    <Modal
      title={product ? "Add product" : "Create product"}
      onClose={handleClose}
      opened={opened}
      withOverlay
      centered
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <div className="mb-5 space-y-3">
          <TextInput
            {...form.getInputProps("name")}
            placeholder="E.G. Cappuccino"
            label="Name"
          />

          <PriceInput form={form} vatRate={activeCategory?.vatRate} />

          <Textarea
            placeholder="E.G. A classic Italian coffee drink"
            {...form.getInputProps("description")}
            label="Description"
          />

          <Input.Wrapper label="Allergenen">
            <AllergensMultiselect form={form} />
          </Input.Wrapper>

          <Switch
            {...form.getInputProps("isOrderable", { type: "checkbox" })}
            label="Available for order"
            withThumbIndicator={false}
            color="green"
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
            {product ? "Update product" : "Create product"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpsertProductModal;

export interface UpsertProductFormValues {
  name: string;
  price: string;
  allergens: string[];
  description: string;
  isOrderable: boolean;
}
