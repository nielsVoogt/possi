import type { Role } from "./role";
import type { Timestamp } from "firebase/firestore";

export interface Employee {
  id?: string;
  userId: string;
  role: Role;
  createdAt?: Timestamp;
  name: string;
  inviteCode: string;
  email: string;
}
