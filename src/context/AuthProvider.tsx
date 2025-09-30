import { useEffect, useState, type ReactNode } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { AuthContext } from "./AuthContext";
import { fetchUserData } from "../services/user";
import { fetchCompanyData } from "../services/company";
// import { LoadingOverlay } from "@mantine/core";
import type { User } from "../types/user";
import type { Company } from "../types/company";
import { LoadingOverlay } from "@mantine/core";
// import { useNavigate } from "react-router-dom";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, loading] = useAuthState(auth);

  const [userData, setUserData] = useState<null | User>(null);
  const [companyData, setCompanyData] = useState<null | Company>(null);

  // const navigate = useNavigate();
  // const [dataLoading, setDataLoading] = useState(false);

  const [allDataLoaded, setAllDataLoaded] = useState(false);

  const clearData = () => {
    setUserData(null);
    setCompanyData(null);
  };

  useEffect(() => {
    if (!user) {
      clearData();
      setAllDataLoaded(false);
      return;
    } else {
      loadData(user.uid);
    }

    async function loadData(uid: string) {
      console.log("I AM LOADING DATA");

      try {
        const userData = await fetchUserData(uid);
        const companyData = await fetchCompanyData(userData.company);

        setUserData(userData as User);
        setCompanyData(companyData as Company);
      } catch (e) {
        console.error(e);
      } finally {
        setAllDataLoaded(true);
      }
    }
  }, [user]);

  if (!allDataLoaded) {
    return <LoadingOverlay visible={true} />;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: loading ?? allDataLoaded,
        userData,
        companyData,
      }}
    >
      {JSON.stringify(allDataLoaded)}
      {JSON.stringify(userData)}
      {JSON.stringify(companyData)}
      {JSON.stringify(user)}

      {children}
    </AuthContext.Provider>
  );
};
