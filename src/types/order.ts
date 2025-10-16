import type { Allergen, Product } from "./product";

import type { Timestamp } from "firebase/firestore";

export interface Order {
  id?: string;
  tableId: string;
  status: "open" | "closed";
  orderLines: OrderLine[];
  totalAmount: number;
  taxAmount: number;
  paymentMethod?: string;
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
