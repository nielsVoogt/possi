import type { Allergen } from "./allergen";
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
}
