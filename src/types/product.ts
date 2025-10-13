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
  MILK: "MILK",
  EGGS: "EGGS",
  PEANUTS: "PEANUTS",
  TREE_NUTS: "TREE_NUTS",
  SOY: "SOY",
  WHEAT: "WHEAT",
  FISH: "FISH",
  SHELLFISH: "SHELLFISH",
  SESAME: "SESAME",
  MUSTARD: "MUSTARD",
  CELERY: "CELERY",
  SULPHITES: "SULPHITES",
  LUPIN: "LUPIN",
  MOLLUSKS: "MOLLUSKS",
} as const;

export type Allergen = keyof typeof ALLERGENS;
