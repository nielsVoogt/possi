import type { Timestamp } from "firebase/firestore";

export interface User {
  companyId: string;
  createdAt?: Timestamp;
  name: string;
}
