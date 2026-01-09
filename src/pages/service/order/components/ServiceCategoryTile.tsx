import type { Category } from "../../../../types/category";
import { UnstyledButton } from "@mantine/core";
import clsx from "clsx";
import { useServiceStore } from "../../store/serviceStore";

const ServiceCategoryTile = ({ category }: { category: Category }) => {
  const { categoryId, setCategoryId } = useServiceStore();

  return (
    <li key={category.id}>
      <UnstyledButton
        onClick={() =>
          categoryId !== category.id && setCategoryId(category.id!)
        }
        className="relative flex w-full p-4 px-6 leading-snug text-black transition-colors border rounded-sm border-white/10 hover:cursor-pointer min-h-24"
        style={{ backgroundColor: category.color }}
      >
        <div
          className={clsx(
            "absolute left-[5px] bottom-[5px] top-[5px] w-[5px] bg-black rounded-lg opacity-0 transition-all 1-translate-y-1 ",
            categoryId === category.id && "opacity-100 translate-0"
          )}
        ></div>

        <div>
          <h3 className="text-lg font-medium leading-tight">{category.name}</h3>
        </div>
      </UnstyledButton>
    </li>
  );
};

export default ServiceCategoryTile;
