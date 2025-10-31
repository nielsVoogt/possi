import type { Category } from "../../../../types/category";
import CategoryTile from "./CategoryTile";
import { LoadingOverlay } from "@mantine/core";
import { useCategories } from "../../../../hooks/useCategories";
import { useProductManagement } from "../../context/useProductManagement";

const Categories = ({
  onCategorySelect,
}: {
  onCategorySelect: (_: Category) => void;
}) => {
  const { data: categories, isLoading } = useCategories();
  const { setActiveCategoryId } = useProductManagement();

  const handleOnEditClick =
    (category: Category) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onCategorySelect(category);
    };

  return (
    <>
      {isLoading && <LoadingOverlay visible />}

      {categories?.length === 0 && <div>No categories found.</div>}

      <ul className="space-y-4">
        {categories?.map((category: Category) => (
          <CategoryTile
            key={category.id}
            category={category}
            setActiveCategoryId={setActiveCategoryId}
            handleOnEditClick={handleOnEditClick}
          />
        ))}
      </ul>
    </>
  );
};

export default Categories;
