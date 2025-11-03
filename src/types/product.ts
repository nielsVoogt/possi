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

export const ALLERGENS = {
  MILK: "Milk",
  EGGS: "Eggs",
  PEANUTS: "Peanuts",
  TREE_NUTS: "Tree Nuts",
  SOY: "Soy",
  WHEAT: "Wheat",
  FISH: "Fish",
  SHELLFISH: "Shellfish",
  SESAME: "Sesame",
  MUSTARD: "Mustard",
  CELERY: "Celery",
  SULPHITES: "Sulphites",
  LUPIN: "Lupin",
  MOLLUSKS: "Mollusks",
} as const;

export type Allergen = keyof typeof ALLERGENS;
