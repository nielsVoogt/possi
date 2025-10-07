import type { Company, Employee } from "../types/company";

import type { User as FirebaseAuthUser } from "firebase/auth";
import { createContext } from "react";

interface AuthContextValue {
  user: FirebaseAuthUser | null | undefined;
  loading: boolean;
  userData: Employee | null; // This is weird <- Why is the user a employee?
  companyData: Company | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  loading: false,
  userData: null,
  companyData: null,
});
