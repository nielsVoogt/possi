import type { Category } from "../../../types/category";
import type { Product } from "../../../types/product";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface ProductManagementState {
  activeCategoryId: string | null;
  setActiveCategoryId: (id: string | null) => void;

  categoryToBeEdited: Category | null;
  setCategoryToBeEdited: (category: Category | null) => void;

  productToBeEdited: Product | null;
  setProductToBeEdited: (product: Product | null) => void;
}

export const useProductManagementStore = create<ProductManagementState>()(
  devtools(
    (set) => ({
      activeCategoryId: null,
      setActiveCategoryId: (id) => set({ activeCategoryId: id }),

      categoryToBeEdited: null,
      setCategoryToBeEdited: (category) =>
        set({ categoryToBeEdited: category }),

      productToBeEdited: null,
      setProductToBeEdited: (product) => set({ productToBeEdited: product }),
    }),
    { name: "ProductManagementStore" }
  )
);
