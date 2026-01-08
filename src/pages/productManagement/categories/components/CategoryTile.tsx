import { Tooltip, UnstyledButton } from "@mantine/core";

import { Beer } from "lucide-react";
import type { Category } from "../../../../types/category";
import ContextActionButton from "../../../../components/buttons/ContextActionButton";
import clsx from "clsx";
import useDeleteCategory from "../../hooks/useDeleteCategory";
import { useProductManagementStore } from "../../store/productManagementStore";

const CategoryTile = ({ category }: { category: Category }) => {
  const { handleDeleteCategory } = useDeleteCategory();
  const { activeCategoryId, setActiveCategoryId, setCategoryToBeEdited } =
    useProductManagementStore();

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
    <li key={category.id}>
      <UnstyledButton
        onClick={() => category.id && setActiveCategoryId(category.id)}
        className="relative w-full p-4 px-6 leading-snug text-black transition-colors border rounded-sm border-white/10 hover:cursor-pointer "
        style={{ backgroundColor: category.color }}
      >
        <div
          className={clsx(
            "absolute left-[5px] bottom-[5px] top-[5px] w-[5px] bg-black rounded-lg opacity-0 transition-all 1-translate-y-1 ",
            activeCategoryId === category.id && "opacity-100 translate-0"
          )}
        ></div>

        <div>
          <div className="flex justify-between mb-4">
            <div>
              <h3 className="flex items-center font-medium">{category.name}</h3>
              <p className="text-sm">{category.productCount} items</p>
            </div>
            <div className="shrink-0">
              {category.isDrinksCategory && (
                <span className="flex items-center self-start">
                  <Tooltip label="Default drinks category">
                    <Beer size={15} className="relative " />
                  </Tooltip>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <ContextActionButton
                variant="EDIT"
                label="Edit"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                  handleOnEditClick(e, category)
                }
              />
              <ContextActionButton
                hoverClass="hover:text-current/100"
                variant="DELETE"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  handleOnDeleteClick(e, category);
                }}
                label="Delete"
              />
            </div>
            <div>{category.vatRate}% VAT</div>
          </div>
        </div>
      </UnstyledButton>
    </li>
  );
};
export default CategoryTile;
