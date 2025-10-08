import { useEffect, useState, type ReactNode } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { AuthContext } from "./AuthContext";
import { fetchCompanyData } from "../services/company";
import { LoadingOverlay } from "@mantine/core";
import type { Company, Employee } from "../types/company";
import { fetchUser } from "../services/user";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, loading] = useAuthState(auth);

  // const [userData, setUserData] = useState<Employee | null>(null);
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
  const [companyData, setCompanyData] = useState<Company | null>(null);
  const [allDataLoaded, setAllDataLoaded] = useState(false);

  const clearData = () => {
    setCurrentEmployee(null);
    setCompanyData(null);
  };

  useEffect(() => {
    if (!user) {
      clearData();
      setAllDataLoaded(false);
      return;
    }

    loadData(user.uid);

    async function loadData(uid: string) {
      console.log("I AM LOADING DATA");

      try {
        const { companyId } = await fetchUser(uid);
        const companyData = await fetchCompanyData(companyId);

        const loggedInEmployee =
          companyData.employees?.find((employee) => employee.userId === uid) ??
          null;

        setCompanyData(companyData);
        setCurrentEmployee(loggedInEmployee);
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
        currentEmployee,
        companyData,
      }}
    >
      {JSON.stringify(allDataLoaded)}
      {JSON.stringify(currentEmployee)}
      {JSON.stringify(companyData)}
      {JSON.stringify(user)}

      {children}
    </AuthContext.Provider>
  );
};
