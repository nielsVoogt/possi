import { useEffect, useState, type ReactNode } from "react";
import { ProductManagementContext } from "./ProductManagementContext";
import useCategories from "../categories/hooks/useCategories";
import type { Category } from "../../../types/category";

export const ProductManagementProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const categories = useCategories();

  useEffect(() => {
    if (activeCategoryId) {
      const category =
        categories.categories.find((cat) => cat.id === activeCategoryId) ||
        null;
      setActiveCategory(category);
    }
  }, [activeCategoryId, categories.categories]);

  console.log("activeCategoryId in provider", activeCategoryId);
  return (
    <ProductManagementContext.Provider
      value={{
        activeCategoryId,
        setActiveCategoryId,
        activeCategory,
      }}
    >
      {children}
    </ProductManagementContext.Provider>
  );
};
