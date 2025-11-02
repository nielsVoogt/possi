import { Button, ScrollArea } from "@mantine/core";
import { useEffect, useState } from "react";

import { LOCALSTORAGE_KEYS } from "../../../types/localStorageKeys";
import Products from "./components/Products";
import SearchField from "../../../components/searchField/SearchField";
import UpsertProductModal from "./components/UpsertProductModal";
import ViewControl from "../../../components/viewControl/ViewControl";
import type { ViewPreference } from "../../../types/preferences";
import { useDisclosure } from "@mantine/hooks";
import { useProductManagement } from "../context/useProductManagement";

const ProductManagement = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [, setPreferredView] = useState<ViewPreference | undefined>(undefined);

  const [
    opened,
    { open: openUpsertProductModal, close: closeUpsertProductModal },
  ] = useDisclosure(false);

  const { productToBeEdited, setProductToBeEdited } = useProductManagement();
  const { activeCategory } = useProductManagement();

  useEffect(() => {
    if (productToBeEdited) {
      openUpsertProductModal();
    }
  }, [productToBeEdited, openUpsertProductModal]);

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
          className="absolute top-0 bottom-0 left-0 right-0 p-6"
          type="always"
          h="100%"
        >
          <div className="flex items-center justify-between mb-6">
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
          <Products
            searchTerm={searchTerm}
            localStorageKey={LOCALSTORAGE_KEYS.PRODUCTS}
          />
        </ScrollArea>
      </div>

      <UpsertProductModal
        opened={opened}
        close={handleClose}
        product={productToBeEdited}
      />
    </div>
  );
};

export default ProductManagement;
