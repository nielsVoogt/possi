/* eslint-disable @typescript-eslint/no-explicit-any */

import type { Product } from "../../../types/product";
import type { Table } from "../../../types/table";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export const useServiceStore = create<any>()(
  devtools(
    (set, get) => ({
      products: [],
      setProducts: (products: Product[]) => set({ products }),
      filteredProducts: [],
      categoryId: null,
      setCategoryId: (categoryId: string | null) => set({ categoryId }),
      filterByCategory: (categoryId: string | null) => {
        if (!categoryId) return set({ filteredProducts: get().products });
        const filtered = get().products.filter(
          (product: Product) => product.categoryId === categoryId
        );
        set({ filteredProducts: filtered });
      },
      table: null,
      setTable: (table: Table | null) => set({ table }),
    }),
    { name: "ServiceStore" }
  )
);
