import type { Company } from "../types/company";
import type { Employee } from "../types/employee";
import type { User as FirebaseAuthUser } from "firebase/auth";
import { createContext } from "react";

interface AuthContextValue {
  user: FirebaseAuthUser | null | undefined;
  loading: boolean;
  currentEmployee: Employee | null;
  companyData: Company | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  loading: false,
  currentEmployee: null,
  companyData: null,
});
