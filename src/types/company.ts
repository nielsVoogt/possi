import type { Employee } from "./employee";
import type { Timestamp } from "firebase/firestore";

export interface Company {
  id?: string;
  companyName: string; // @TODO: rename to name, company.companyName is redundant
  createdAt?: Timestamp;
  adminId?: string;
  employees?: Employee[];
}
