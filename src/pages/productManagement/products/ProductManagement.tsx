import { Button, ScrollArea } from "@mantine/core";
import { useEffect, useState } from "react";

import Products from "./components/Products";
import SearchField from "../../../components/searchField/SearchField";
import UpsertProductModal from "./components/UpsertProductModal";
import useActiveCategory from "../hooks/useActiveCategory";
import { useDisclosure } from "@mantine/hooks";
import { useProductManagementStore } from "../store/productManagementStore";

const ProductManagement = () => {
  const { productToBeEdited, setProductToBeEdited, activeCategoryId } =
    useProductManagementStore();
  const { activeCategory } = useActiveCategory();

  const [searchTerm, setSearchTerm] = useState<string>("");

  const [
    opened,
    { open: openUpsertProductModal, close: closeUpsertProductModal },
  ] = useDisclosure(false);

  useEffect(() => {
    if (productToBeEdited) {
      openUpsertProductModal();
    }
  }, [productToBeEdited, openUpsertProductModal]);

  useEffect(() => {
    setSearchTerm("");
  }, [activeCategoryId]);

  const handleClose = () => {
    closeUpsertProductModal();
    setTimeout(() => {
      setProductToBeEdited(null);
    }, 300);
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-6 border-b border-b-white/30">
        {!activeCategory ? (
          <div className="absolute leading-none">
            <h1 className="text-lg font-medium">Products</h1>
            <p className="text-sm opacity-70">
              Select a category to view products
            </p>
          </div>
        ) : (
          <div className="absolute leading-none">
            <h1 className="text-lg font-medium">{activeCategory.name}</h1>
            <p className="text-sm opacity-70">{activeCategory.vatRate}% VAT</p>
          </div>
        )}

        <div className="flex gap-3 ml-auto">
          <SearchField
            placeholder="Search products.."
            setSearchTerm={setSearchTerm}
            disabled={!activeCategory}
            searchTerm={searchTerm}
          />

          <Button
            onClick={openUpsertProductModal}
            disabled={!activeCategory}
            className="ml-auto"
            variant="primary"
          >
            Add product
          </Button>
        </div>
      </div>

      <div className="relative flex-1">
        <ScrollArea
          className="absolute top-0 bottom-0 left-0 right-0"
          classNames={{ scrollbar: "z-20" }}
          type="always"
          h="100%"
        >
          <div className="p-6 ">
            <Products searchTerm={searchTerm} />
          </div>
        </ScrollArea>
      </div>

      <UpsertProductModal
        opened={opened}
        close={handleClose}
        product={productToBeEdited}
        activeCategory={activeCategory}
      />
    </div>
  );
};

export default ProductManagement;
