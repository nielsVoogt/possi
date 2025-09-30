import type { User } from "firebase/auth";
import { createContext } from "react";

export interface UserData {
  role: string;
  company: string;
}

interface AuthContextValue {
  user: User | null | undefined;
  loading: boolean;
  userData: null | UserData;
  companyData: {
    name: string;
  } | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: undefined,
  loading: false,
  userData: null,
  companyData: null,
});
