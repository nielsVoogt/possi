import MEAL_COURSES from "../../../constants/mealCourses";
import type { MealCourse } from "../../../types/mealCourse";
import type { Product } from "../../../types/product";
import type { Table } from "../../../types/table";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface OrderState {
  products: Product[];
  setProducts: (products: Product[]) => void;
  filteredProducts: Product[];
  categoryId: string | null;
  setCategoryId: (categoryId: string | null) => void;
  selectedTable: Table | null;
  setSelectedTable: (table: Table | null) => void;
  mealCourse: MealCourse;
  setMealCourse: (mealCourse: MealCourse) => void;
}

export const useServiceStore = create<OrderState>()(
  devtools(
    (set, get) => ({
      products: [],
      setProducts: (products: Product[]) => set({ products }),
      filteredProducts: [],
      categoryId: null,
      setCategoryId: (categoryId: string | null) => {
        set({ categoryId });
        set({
          filteredProducts: get().products.filter(
            (product: Product) => product.categoryId === categoryId
          ),
        });
      },
      mealCourse: MEAL_COURSES.STARTER,
      setMealCourse: (mealCourse: MealCourse) => set({ mealCourse }),
      selectedTable: null,
      setSelectedTable: (table: Table | null) => set({ selectedTable: table }),
    }),
    { name: "ServiceStore" }
  )
);
