import { useEffect, useState } from "react";

import { Button } from "@mantine/core";
import type { Product } from "../../../types/product";
import UpsertProductModal from "./components/UpsertProductModal";
import { useDisclosure } from "@mantine/hooks";

const Products = () => {
  const [opened, { open: openUpsertProductModal, close }] =
    useDisclosure(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (selectedProduct) {
      open();
    }
  }, [selectedProduct, openUpsertProductModal]);

  const handleClose = () => {
    setSelectedProduct(null);
    close();
  };

  return (
    <div>
      <Button variant="default" onClick={openUpsertProductModal}>
        Add product in
      </Button>
      <UpsertProductModal
        opened={opened}
        close={handleClose}
        product={selectedProduct}
      />
    </div>
  );
};

export default Products;
