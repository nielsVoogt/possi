import type { Allergen } from "./allergen";
import type { MealCourse } from "./mealCourse";
import type { Timestamp } from "firebase/firestore";

export interface Product {
  id?: string;
  name: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  price: number;
  categoryId: string;
  allergens: Allergen[] | [];
  description?: string;
  isOrderable: boolean;
  vatRate?: number;
  defaultMealCourse?: MealCourse;
}
