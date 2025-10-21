import type { Category } from "../../../types/category";
import { useCategories } from "../../../hooks/useCategories";
import { useServiceStore } from "../store/serviceStore";

const ServiceCategories = () => {
  const { data: categories } = useCategories();
  const { categoryId, setCategoryId } = useServiceStore();

  return (
    categories && (
      <div>
        {categories
          .filter((category: Category) => category.productCount > 0)
          .map((category) => (
            <div
              key={category.id}
              onClick={() =>
                categoryId !== category.id && setCategoryId(category.id!)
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
