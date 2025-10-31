import { useEffect, useState } from "react";

import { Button } from "@mantine/core";
import Categories from "./components/Categories";
import type { Category } from "../../../types/category";
import UpsertCategoryModal from "./components/UpsertCategoryModal";
import { useDisclosure } from "@mantine/hooks";

const CategoryManagement = () => {
  const [
    upsertCategoryModalOpened,
    { open: openUpsertCategoryModal, close: closeUpsertCategoryModal },
  ] = useDisclosure(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  useEffect(() => {
    if (selectedCategory) {
      openUpsertCategoryModal();
    }
  }, [selectedCategory, openUpsertCategoryModal]);

  const handleClose = () => {
    setSelectedCategory(null);
    closeUpsertCategoryModal();
  };

  return (
    <>
      <div className="border-r border-r-white/30">
        <div className="flex items-center justify-between px-6 py-6 border-b border-b-white/30">
          <h1 className="text-lg font-semibold">Categories</h1>
          <Button
            variant="primary"
            onClick={openUpsertCategoryModal}
            className="ml-auto"
          >
            Add category
          </Button>
        </div>
        <Categories onCategorySelect={setSelectedCategory} />
      </div>

      <UpsertCategoryModal
        opened={upsertCategoryModalOpened}
        close={handleClose}
        category={selectedCategory}
      />
    </>
  );
};

export default CategoryManagement;
