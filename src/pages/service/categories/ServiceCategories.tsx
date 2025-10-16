import { useCategories } from "../../../hooks/useCategories";
import { useServiceStore } from "../store/serviceStore";
import { useShallow } from "zustand/react/shallow";

const ServiceCategories = () => {
  const { data: categories } = useCategories();

  const { categoryId, setCategoryId } = useServiceStore(
    useShallow(({ categoryId, setCategoryId }) => ({
      categoryId,
      setCategoryId,
    }))
  );

  return (
    categories && (
      <div>
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() =>
              categoryId !== category.id && setCategoryId(category.id)
            }
            className={
              categoryId === category.id ? "bg-green-500" : "bg-gray-200"
            }
          >
            {category.name}
          </div>
        ))}
      </div>
    )
  );
};

export default ServiceCategories;
