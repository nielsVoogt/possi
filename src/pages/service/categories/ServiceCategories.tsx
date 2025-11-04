import type { Category } from "../../../types/category";
import ServiceCategoryTile from "./components/ServiceCategoryTile";
import { useCategories } from "../../../hooks/useCategories";

const ServiceCategories = () => {
  const { data: categories, isLoading: loadingCategories } = useCategories();

  if (loadingCategories) {
    return <div>Loading categories...</div>;
  }

  if (!categories || categories?.length === 0) {
    return <div>No categories found.</div>;
  }

  return (
    <ul className="h-full p-4 space-y-3 overflow-y-auto">
      {categories
        .filter((category: Category) => category.productCount > 0)
        .map((category: Category) => (
          <ServiceCategoryTile key={category.id} category={category} />
        ))}
    </ul>
  );
};

export default ServiceCategories;
