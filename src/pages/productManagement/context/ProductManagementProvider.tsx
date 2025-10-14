import { useEffect, useState, type ReactNode } from "react";
import { ProductManagementContext } from "./ProductManagementContext";
import type { Category } from "../../../types/category";
import { useCategories } from "../../../hooks/useCategories";
import { useAuth } from "../../../context/useAuth";

export const ProductManagementProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { companyData } = useAuth();
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const { data: categories } = useCategories(companyData?.id);

  useEffect(() => {
    if (activeCategoryId) {
      const category =
        categories?.find((cat) => cat.id === activeCategoryId) || null;
      setActiveCategory(category);
    }
  }, [activeCategoryId, categories]);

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
