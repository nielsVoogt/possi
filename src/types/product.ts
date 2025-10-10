import type { Timestamp } from "firebase/firestore";

export interface Product {
  id?: string;
  name: string;
  createdAt?: Timestamp;
  price: number;
  categoryId: string;
  allergens: string[];
  description: string;
}
