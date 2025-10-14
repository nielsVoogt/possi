import type { Category } from "../../../../types/category";
import { LoadingOverlay } from "@mantine/core";
import { useProductManagement } from "../../context/useProductManagement";
import { useCategories } from "../../../../hooks/useCategories";
import { useAuth } from "../../../../context/useAuth";

const CategoryList = ({
  onCategorySelect,
}: {
  onCategorySelect: (_: Category) => void;
}) => {
  const { companyData } = useAuth();
  const { data: categories, isLoading } = useCategories(companyData?.id);
  const { setActiveCategoryId } = useProductManagement();

  const handleOnEditClick =
    (category: Category) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onCategorySelect(category);
    };

  return (
    <div className="relative">
      <h1>Categories:</h1>

      {isLoading && <LoadingOverlay visible />}

      {categories?.length === 0 && <div>No categories found.</div>}

      {categories?.map((category: Category) => (
        <div
          key={category.id}
          style={{ backgroundColor: category.color }}
          onClick={() => category.id && setActiveCategoryId(category.id)}
        >
          {category.id}
          <div>{category.name}</div>
          <div>{category.productCount}</div>
          <button onClick={handleOnEditClick(category)}>Edit</button>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;
