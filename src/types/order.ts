import type { Allergen } from "./allergen";
import type { MealCourse } from "./mealCourse";
import type { OrderStatus } from "./orderStatus";
import type { PaymentMethod } from "./paymentMethod";
import type { Product } from "./product";
import type { Timestamp } from "firebase/firestore";

export interface Order {
  id?: string;
  table: {
    id: string;
    name: string;
  };
  status: OrderStatus;
  orderLines: OrderLine[];
  subtotalAmount: number;
  totalAmount: number;
  vatAmount: number;
  paymentMethod?: PaymentMethod;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  note?: null | string;
}

export interface OrderLine {
  id: string;
  product: Product;
  quantity: number;
  omittedAllergens?: Allergen[];
  mealCourse?: MealCourse;
  note?: string;
  addedBy: {
    id: string;
    name: string;
  };
  readyForServing: boolean;
}
