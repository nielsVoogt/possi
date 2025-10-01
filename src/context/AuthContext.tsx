import type { User as FirebaseAuthUser } from "firebase/auth";
import { createContext } from "react";

interface AuthContextValue {
  user: FirebaseAuthUser | null | undefined;
  loading: boolean;
  userData: any | null;
  companyData: any | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  loading: false,
  userData: null,
  companyData: null,
});
