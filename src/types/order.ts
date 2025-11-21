import type { Allergen } from "./allergen";
import type { MealCourse } from "./mealCourse";
import type { PaymentMethod } from "./paymentMethod";
import type { Product } from "./product";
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
  createdAt: Timestamp;
  updatedAt?: Timestamp;
  note?: string;
}

export interface OrderLine {
  id: string;
  product: Product;
  quantity: number;
  omittedAllergens?: Allergen[];
  mealCourse?: MealCourse;
  // addedBy: {
  //   userId: string;
  //   name: string;
  // };
  note?: string;
  // readyForService: boolean;
}
