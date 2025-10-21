import {
  Button,
  Input,
  Modal,
  NumberInput,
  Switch,
  TextInput,
  Textarea,
} from "@mantine/core";
import { addProduct, updateProduct } from "../../../../api/products";

import AllergensMultiselect from "./AllergensMultiselect";
import type { Product } from "../../../../types/product";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import { useCategories } from "../../../../hooks/useCategories";
import { useEffect } from "react";
import { useForm } from "@mantine/form";
import { useProductManagement } from "../../context/useProductManagement";
import useProductsByCategory from "../hooks/useProductsByCategory";
import { useQueryClient } from "@tanstack/react-query";

interface UpsertProductModalProps {
  opened: boolean;
  close: () => void;
  product?: Product | null;
}

export interface UpsertProductFormValues {
  name: string;
  price: string;
  allergens: string[];
  description: string;
  isOrderable: boolean;
}

const UpsertProductModal = ({
  opened,
  close,
  product,
}: UpsertProductModalProps) => {
  const { activeCategoryId, activeCategory } = useProductManagement();
  const { companyData } = useAuth();
  const { refetch: refetchProducts } = useProductsByCategory();
  const { refetch: refetchCategories } = useCategories();
  const queryClient = useQueryClient();

  const form = useForm<UpsertProductFormValues>({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      price: "",
      allergens: [],
      description: "",
      isOrderable: true,
    },

    validate: {
      name: (value) => (value ? null : "Name is required"),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    try {
      if (
        !activeCategory ||
        !activeCategoryId ||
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
        categoryId: activeCategoryId,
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
      form.reset();
      close();
    } catch (err) {
      console.log("Something went wrong:", err);
    }
  };

  useEffect(() => {
    if (product) {
      form.setValues({
        name: product.name,
        price: String(product.price),
        allergens: product.allergens,
        description: product.description,
        isOrderable: product.isOrderable,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const handleClose = () => {
    form.reset();
    close();
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title={product ? "Edit product" : "Create product"}
      withOverlay
      centered
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <div className="mb-5 space-y-3">
          <TextInput
            {...form.getInputProps("name")}
            placeholder="Naam"
            withAsterisk
            label="Name"
          />

          <NumberInput
            {...form.getInputProps("price")}
            label="Prijs ex. BTW"
            placeholder="00.00"
            hideControls
            prefix="€"
          />

          <Textarea
            {...form.getInputProps("description")}
            label="Description"
          />

          <Input.Wrapper label="Allergenen">
            <AllergensMultiselect form={form} />
          </Input.Wrapper>

          <Switch
            defaultChecked
            {...form.getInputProps("isOrderable")}
            label="Product is bestelbaar"
            withThumbIndicator={false}
            color="green"
          />
        </div>

        <Button type="submit">
          {product ? "Update product" : "Create product"}
        </Button>
      </form>
    </Modal>
  );
};

export default UpsertProductModal;
