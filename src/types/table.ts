import type { Timestamp } from "firebase/firestore";

export interface Table {
  id?: string;
  name: string;
  location?: string;
  capacity: number;
  orderId?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}
