import { useEffect, useState } from "react";

import { Button } from "@mantine/core";
import type { Product } from "../../../types/product";
import ProductList from "./components/ProductList";
import UpsertProductModal from "./components/UpsertProductModal";
import { useDisclosure } from "@mantine/hooks";
import { useProductManagement } from "../context/useProductManagement";

const ProductManagement = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { activeCategory } = useProductManagement();

  useEffect(() => {
    if (selectedProduct) {
      open();
    }
  }, [selectedProduct, open]);

  const handleClose = () => {
    setSelectedProduct(null);
    close();
  };

  if (!activeCategory) {
    return <div>Please select a category to manage products.</div>;
  }

  return (
    <div className="mt-10">
      <Button variant="default" onClick={open}>
        Add product in {activeCategory?.name}
      </Button>
      <UpsertProductModal
        opened={opened}
        close={handleClose}
        product={selectedProduct}
      />
      <ProductList onProductSelect={setSelectedProduct} />
    </div>
  );
};

export default ProductManagement;
