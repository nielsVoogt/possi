import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Category } from "../../../types/category";

interface ProductManagementContextValue {
  activeCategoryId: string | null;
  setActiveCategoryId: Dispatch<SetStateAction<string | null>>;
  activeCategory: Category | null;
}

export const ProductManagementContext =
  createContext<ProductManagementContextValue>({
    activeCategoryId: null,
    setActiveCategoryId: () => {},
    activeCategory: null,
  });
