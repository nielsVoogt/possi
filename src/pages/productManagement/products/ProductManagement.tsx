import { Button, ScrollArea } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";

import { LOCALSTORAGE_KEYS } from "../../../types/localStorageKeys";
import Products from "./components/Products";
import SearchField from "../../../components/searchField/SearchField";
import UpsertProductModal from "./components/UpsertProductModal";
import ViewControl from "../../../components/viewControl/ViewControl";
import type { ViewPreference } from "../../../types/preferences";
import { useCategories } from "../../../hooks/useCategories";
import { useDisclosure } from "@mantine/hooks";
import { useProductManagementStore } from "../store/productManagementStore";

const ProductManagement = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [, setPreferredView] = useState<ViewPreference | undefined>(undefined);

  const [
    opened,
    { open: openUpsertProductModal, close: closeUpsertProductModal },
  ] = useDisclosure(false);

  const { productToBeEdited, setProductToBeEdited, activeCategoryId } =
    useProductManagementStore();

  const { data: categories } = useCategories();

  const activeCategory = useMemo(() => {
    return categories?.find((cat) => cat.id === activeCategoryId) || null;
  }, [categories, activeCategoryId]);

  useEffect(() => {
    if (productToBeEdited) {
      openUpsertProductModal();
    }
  }, [productToBeEdited, openUpsertProductModal]);

  useEffect(() => {
    setSearchTerm("");
  }, [activeCategoryId]);

  const handleClose = () => {
    setProductToBeEdited(null);
    closeUpsertProductModal();
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-6 border-b border-b-white/30">
        {!activeCategory ? (
          <h1 className="text-lg font-medium">Products</h1>
        ) : (
          <div className="absolute leading-none">
            <h1 className="text-lg font-medium">{activeCategory.name}</h1>
            <p className="text-sm opacity-70">{activeCategory.vatRate}% BTW</p>
          </div>
        )}

        <Button
          onClick={openUpsertProductModal}
          disabled={!activeCategory}
          className="ml-auto"
          variant="primary"
        >
          Add product
        </Button>
      </div>

      <div className="relative flex-1">
        <ScrollArea
          className="absolute top-0 bottom-0 left-0 right-0"
          classNames={{ scrollbar: "z-20" }}
          type="always"
          h="100%"
        >
          <div className="sticky top-0 flex items-center justify-between mb-6 bg-[#111315] z-10 p-6 pb-0">
            <SearchField
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              placeholder="Search products.."
            />
            <ViewControl
              localStorageKey={LOCALSTORAGE_KEYS.PRODUCTS}
              setPreferredView={setPreferredView}
            />
          </div>

          <div className="p-6 pt-0">
            <Products
              searchTerm={searchTerm}
              localStorageKey={LOCALSTORAGE_KEYS.PRODUCTS}
            />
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
