import type { Category } from "../../../../types/category";
import { useProductManagement } from "../../context/useProductManagement";

interface CategoryTileProps {
  category: Category;
  setActiveCategoryId: (id: string) => void;
  handleOnEditClick: (
    category: Category
  ) => (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const CategoryTile = ({
  category,
  setActiveCategoryId,
  handleOnEditClick,
}: CategoryTileProps) => {
  const { activeCategoryId } = useProductManagement();

  return (
    <li
      key={category.id}
      style={{ backgroundColor: category.color }}
      onClick={() => category.id && setActiveCategoryId(category.id)}
      className="relative px-5 py-4 rounded-sm cursor-pointer text-zinc-800"
    >
      {activeCategoryId === category.id && (
        <div className="absolute left-[5px] bottom-[5px] top-[5px] w-[5px] bg-black rounded-lg"></div>
      )}
      <div className="text-xl font-medium">{category.name}</div>
      <div>{category.productCount} items</div>
      <div className="text-xs">{category.vatRate}% BTW</div>
      <button onClick={handleOnEditClick(category)}>Edit</button>
    </li>
  );
};
export default CategoryTile;
