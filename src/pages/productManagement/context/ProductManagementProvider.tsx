import { useEffect, useState, type ReactNode } from "react";
import { ProductManagementContext } from "./ProductManagementContext";
import type { Category } from "../../../types/category";
import { useCategories } from "../../../hooks/useCategories";
import type { Product } from "../../../types/product";

export const ProductManagementProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const [categoryToBeEdited, setCategoryToBeEdited] = useState<Category | null>(
    null
  );
  const [productToBeEdited, setProductToBeEdited] = useState<Product | null>(
    null
  );

  const { data: categories } = useCategories();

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
        categoryToBeEdited,
        setCategoryToBeEdited,
        productToBeEdited,
        setProductToBeEdited,
      }}
    >
      {children}
    </ProductManagementContext.Provider>
  );
};
