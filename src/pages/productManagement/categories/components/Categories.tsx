import type { Category } from "../../../../types/category";
import CategoryTile from "./CategoryTile";
import EmptyMessage from "../../../../components/emptyMessage/EmptyMessage";
import { LoadingOverlay } from "@mantine/core";
import { useCategories } from "../../../../hooks/useCategories";

const Categories = () => {
  const { categories, isLoading } = useCategories();
  return (
    <div className="p-5">
      {isLoading && <LoadingOverlay />}

      {categories?.length === 0 && (
        <EmptyMessage
          heading="No categories"
          subtitle="Add categories to get started"
        />
      )}

      <ul className="space-y-4">
        {categories?.map((category: Category) => (
          <CategoryTile key={category.id} category={category} />
        ))}
      </ul>
    </div>
  );
};

export default Categories;
