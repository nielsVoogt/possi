import type { Category } from "../../../types/category";
import ScrollableContainer from "../components/ScrollableContainer";
import ServiceCategoryTile from "./components/ServiceCategoryTile";
import { useCategories } from "../../../hooks/useCategories";

const ServiceCategories = ({ loading }: { loading: boolean }) => {
  const { categories } = useCategories();

  if (!categories || categories?.length === 0) {
    return <div>No categories found.</div>;
  }

  return (
    <ScrollableContainer
      loading={loading}
      className={"border-r border-r-white/20"}
    >
      <ul className="h-full space-y-3 overflow-y-auto">
        {categories
          .filter((category: Category) => category.productCount > 0)
          .map((category: Category) => (
            <ServiceCategoryTile key={category.id} category={category} />
          ))}
      </ul>
    </ScrollableContainer>
  );
};

export default ServiceCategories;
