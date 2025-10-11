import type { Timestamp } from "firebase/firestore";

export interface Employee {
  userId: string;
  role: string;
  createdAt?: Timestamp;
  name: string;
  inviteCode: string;
  email: string;
}
