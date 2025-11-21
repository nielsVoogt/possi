import type { Timestamp } from "firebase/firestore";

export interface Category {
  id?: string;
  createdAt?: Timestamp;
  name: string;
  color: string;
  productCount: number;
  vatRate: number;
  isDrinksCategory?: boolean;
}
