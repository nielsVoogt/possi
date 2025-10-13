import { createContext, type Dispatch, type SetStateAction } from "react";
import type { Category } from "../../../types/category";
import type { Product } from "../../../types/product";

interface CategoriesAndProductsContextValue {
  categories: Category[] | null;
  selectedCategory: Category | null;
  setSelectedCategory: Dispatch<SetStateAction<Category | null>>;
  products: Product[] | null; // Replace 'any' with the actual product type
}

export const CategoriesAndProductsContext =
  createContext<CategoriesAndProductsContextValue>({
    categories: null,
    selectedCategory: null,
    setSelectedCategory: () => {},
    products: null,
  });
