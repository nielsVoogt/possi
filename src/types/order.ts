import type { Allergen, Product } from "./product";

import type { Timestamp } from "firebase/firestore";

export interface Order {
  id?: string;
  tableId: string;
  status: "open" | "closed";
  orderLines: OrderLine[];
  totalAmount: number;
  taxAmount: number;
  paymentMethod?: PaymentMethod;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  note?: string;
}

export interface OrderLine {
  product: OrderLineProduct;
  quantity: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  note?: string;
  lineTotal: number;
  lineTax: number;
}

interface OrderLineProduct extends Product {
  omittedAllergens?: Allergen[];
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
