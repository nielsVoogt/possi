import { Button, ScrollArea } from "@mantine/core";

import Categories from "./components/Categories";
import UpsertCategoryModal from "./components/UpsertCategoryModal";
import { useDisclosure } from "@mantine/hooks";
import { useEffect } from "react";
import { useProductManagementStore } from "../store/productManagementStore";

const CategoryManagement = () => {
  const [
    upsertCategoryModalOpened,
    { open: openUpsertCategoryModal, close: closeUpsertCategoryModal },
  ] = useDisclosure(false);

  const { categoryToBeEdited, setCategoryToBeEdited } =
    useProductManagementStore();

  useEffect(() => {
    if (categoryToBeEdited) {
      openUpsertCategoryModal();
    }
  }, [categoryToBeEdited, openUpsertCategoryModal]);

  const handleClose = () => {
    setCategoryToBeEdited(null);
    closeUpsertCategoryModal();
  };

  return (
    <>
      <div className="flex flex-col border-r border-r-white/30">
        <div className="flex items-center justify-between p-6 border-b border-b-white/30">
          <h1 className="text-lg font-medium">Categories</h1>
          <Button
            variant="primary"
            onClick={openUpsertCategoryModal}
            className="ml-auto"
          >
            Add category
          </Button>
        </div>
        <div className="relative flex-1">
          <ScrollArea
            className="absolute top-0 bottom-0 left-0 right-0"
            type="always"
            h="100%"
          >
            <Categories />
          </ScrollArea>
        </div>
      </div>

      <UpsertCategoryModal
        opened={upsertCategoryModalOpened}
        close={handleClose}
        category={categoryToBeEdited}
      />
    </>
  );
};

export default CategoryManagement;
