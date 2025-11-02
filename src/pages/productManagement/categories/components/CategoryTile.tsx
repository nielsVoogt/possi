import type { Category } from "../../../../types/category";
import TileButton from "../../../../components/buttons/TileButton";
import useDeleteCategory from "../../hooks/useDeleteCategory";
import { useProductManagement } from "../../context/useProductManagement";

const CategoryTile = ({ category }: { category: Category }) => {
  const { handleDeleteCategory } = useDeleteCategory();
  const { activeCategoryId, setActiveCategoryId, setCategoryToBeEdited } =
    useProductManagement();

  const handleOnDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    category: Category
  ) => {
    e.stopPropagation();
    handleDeleteCategory(category);
  };

  const handleOnEditClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    category: Category
  ) => {
    e.stopPropagation();
    setCategoryToBeEdited(category);
  };

  return (
    <li
      key={category.id}
      style={{ backgroundColor: category.color }}
      onClick={() => category.id && setActiveCategoryId(category.id)}
      className="relative w-full p-4 px-6 leading-snug text-black transition-colors border rounded-sm border-white/10 hover:cursor-pointer"
    >
      {activeCategoryId === category.id && (
        <div className="absolute left-[5px] bottom-[5px] top-[5px] w-[5px] bg-black rounded-lg"></div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-medium">{category.name}</h3>
            <p className="text-sm">{category.productCount} items</p>
          </div>
          <div className="shrink-0"></div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <TileButton
              variant="EDIT"
              label="Edit"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                handleOnEditClick(e, category)
              }
            />
            <TileButton
              hoverClass="hover:text-current/100"
              variant="DELETE"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                handleOnDeleteClick(e, category);
              }}
              label="Delete"
            />
          </div>
          <div>{category.vatRate}% BTW</div>
        </div>
      </div>
    </li>
  );
};
export default CategoryTile;
