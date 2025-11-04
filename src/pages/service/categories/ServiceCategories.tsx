import type { Category } from "../../../types/category";
import { ScrollArea } from "@mantine/core";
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
    <div className="relative flex-1 border-r border-white/20">
      <ScrollArea
        className="absolute top-0 bottom-0 left-0 right-0"
        type="always"
        h="100%"
      >
        <ul className="h-full p-4 space-y-3 overflow-y-auto">
          {categories
            .filter((category: Category) => category.productCount > 0)
            .map((category: Category) => (
              <ServiceCategoryTile key={category.id} category={category} />
            ))}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default ServiceCategories;
