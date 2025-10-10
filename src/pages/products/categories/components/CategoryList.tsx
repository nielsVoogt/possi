import type { Category } from "../../../../types/category";
import { LoadingOverlay } from "@mantine/core";
import useCategories from "../hooks/useCategories";

const CategoryList = ({
  onCategorySelect,
}: {
  onCategorySelect: (_: Category) => void;
}) => {
  const { categories, loading } = useCategories();

  return (
    <div>
      <h1>Categories:</h1>

      <LoadingOverlay visible={loading} />

      {categories.length === 0 && <div>No categories found.</div>}

      {categories?.map((category: Category) => (
        <div key={category.id} style={{ backgroundColor: category.color }}>
          <div>{category.name}</div>
          <button onClick={() => onCategorySelect(category)}>Edit</button>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;
