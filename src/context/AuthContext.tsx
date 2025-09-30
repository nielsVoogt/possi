import type { Company } from "../types/company";
import type { User as FirebaseAuthUser } from "firebase/auth";
import type { User } from "../types/user";
import { createContext } from "react";

interface AuthContextValue {
  user: FirebaseAuthUser | null | undefined;
  loading: boolean;
  userData: User | null;
  companyData: Company | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  loading: false,
  userData: null,
  companyData: null,
});
