import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Category } from "../../../types/category";
import type { Product } from "../../../types/product";

interface ProductManagementContextValue {
  activeCategoryId: string | null;
  setActiveCategoryId: Dispatch<SetStateAction<string | null>>;
  activeCategory: Category | null;
  categoryToBeEdited: Category | null;
  setCategoryToBeEdited: Dispatch<SetStateAction<Category | null>>;
  productToBeEdited: Product | null;
  setProductToBeEdited: Dispatch<SetStateAction<Product | null>>;
}

export const ProductManagementContext =
  createContext<ProductManagementContextValue>({
    activeCategoryId: null,
    setActiveCategoryId: () => {},
    activeCategory: null,
    categoryToBeEdited: null,
    setCategoryToBeEdited: () => {},
    productToBeEdited: null,
    setProductToBeEdited: () => {},
  });
