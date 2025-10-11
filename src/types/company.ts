import type { Employee } from "./employee";
import type { Timestamp } from "firebase/firestore";

export interface Company {
  id?: string;
  companyName: string;
  createdAt?: Timestamp;
  adminId?: string;
  employees?: Employee[];
}
