import { useEffect, useState } from "react";

import { Button } from "@mantine/core";
import type { Category } from "../../../types/category";
import CategoryList from "./components/CategoryList";
import UpsertCategoryModal from "./components/UpsertCategoryModal";
import { useDisclosure } from "@mantine/hooks";

const Categories = () => {
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  console.log("selectedCategory", selectedCategory);

  useEffect(() => {
    if (selectedCategory) {
      open();
    }
  }, [selectedCategory, open]);

  const handleClose = () => {
    setSelectedCategory(null);
    close();
  };

  return (
    <div>
      <Button variant="default" onClick={open}>
        Add category
      </Button>
      <UpsertCategoryModal
        opened={opened}
        close={handleClose}
        category={selectedCategory}
      />
      <CategoryList onCategorySelect={setSelectedCategory} />
    </div>
  );
};

export default Categories;
