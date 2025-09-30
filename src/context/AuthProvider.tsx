/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, type ReactNode } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { AuthContext, type UserData } from "./AuthContext";
import { fetchUserData } from "../services/user";
import { fetchCompanyData } from "../services/company";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, loading] = useAuthState(auth);
  const [userData, setUserData] = useState<null | UserData>(null);
  const [companyData, setCompanyData] = useState<null | any>(null);

  const [dataLoading, setDataLoading] = useState(false);

  const clearData = () => {
    setUserData(null);
    setCompanyData(null);
  };

  useEffect(() => {
    if (!user) {
      clearData();
      return;
    } else {
      loadData(user.uid);
    }

    async function loadData(uid: string) {
      setDataLoading(true);

      try {
        const userData = await fetchUserData(uid);
        const companyData = await fetchCompanyData(userData.company);

        setUserData(userData as UserData);
        setCompanyData(companyData);
      } catch (e) {
        console.error(e);
      } finally {
        setDataLoading(false);
      }
    }
  }, [user]);

  console.log(user, userData, companyData);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: loading || dataLoading,
        userData,
        companyData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
