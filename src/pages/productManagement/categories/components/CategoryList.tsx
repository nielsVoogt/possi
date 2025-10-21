import { LoadingOverlay, Title } from "@mantine/core";

import type { Category } from "../../../../types/category";
import { useCategories } from "../../../../hooks/useCategories";
import { useProductManagement } from "../../context/useProductManagement";

const CategoryList = ({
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
    <div>
      <Title order={2}>Categories:</Title>

      {isLoading && <LoadingOverlay visible />}

      {categories?.length === 0 && <div>No categories found.</div>}

      <ul className="grid grid-cols-7 gap-3">
        {categories?.map((category: Category) => (
          <li
            key={category.id}
            style={{ backgroundColor: category.color }}
            onClick={() => category.id && setActiveCategoryId(category.id)}
            className="px-5 py-4 rounded-md cursor-pointer text-zinc-800"
          >
            <div className="text-xl font-medium">{category.name}</div>
            <div>{category.productCount} items</div>
            <div className="text-xs">{category.vatRate}% BTW</div>
            <button onClick={handleOnEditClick(category)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryList;
