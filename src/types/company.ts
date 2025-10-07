import type { Timestamp } from "firebase/firestore";

export interface Employee {
  userId: string;
  role: string;
  createdAt?: Timestamp;
}

export interface Company {
  id?: string;
  companyName: string;
  createdAt?: Timestamp;
  adminId?: string;
  employees?: Employee[];
}
