import type { Allergen, Product } from "./product";

import type { Timestamp } from "firebase/firestore";

export interface Order {
  id?: string;
  table: {
    id: string;
    name: string;
  };
  status: "open" | "closed" | null;
  orderLines: OrderLine[];
  subtotalAmount: number;
  totalAmount: number;
  vatAmount: number;
  paymentMethod?: PaymentMethod;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  note?: string;
}

export interface OrderLine {
  id: string;
  product: Product;
  quantity: number;
  omittedAllergens?: Allergen[];
  addedBy?: string;
  note?: string;
}

export const PaymentMethods = {
  CASH: "cash",
  CARD: "card",
  APPLE_PAY: "apple_pay",
  GOOGLE_PAY: "google_pay",
  OTHER: "other",
} as const;

export type PaymentMethod =
  (typeof PaymentMethods)[keyof typeof PaymentMethods];
