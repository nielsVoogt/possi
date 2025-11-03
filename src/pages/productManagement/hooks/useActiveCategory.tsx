import { useCategories } from "../../../hooks/useCategories";
import { useMemo } from "react";
import { useProductManagementStore } from "../store/productManagementStore";

const useActiveCategory = () => {
  const { data: categories } = useCategories();
  const { activeCategoryId } = useProductManagementStore();

  const activeCategory = useMemo(() => {
    return categories?.find((cat) => cat.id === activeCategoryId) || null;
  }, [categories, activeCategoryId]);

  return { activeCategory };
};

export default useActiveCategory;
