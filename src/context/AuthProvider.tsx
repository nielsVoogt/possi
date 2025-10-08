import { useEffect, useState, type ReactNode } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { AuthContext } from "./AuthContext";
import { fetchCompanyData } from "../services/company";
import { LoadingOverlay } from "@mantine/core";
import type { Company, Employee } from "../types/company";
import { fetchUser } from "../services/user";
import { useNavigate } from "react-router-dom";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, loading] = useAuthState(auth);

  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);
  const [companyData, setCompanyData] = useState<Company | null>(null);
  const [fetchingData, setFetchingData] = useState(false);

  const navigate = useNavigate();

  const clearData = () => {
    setCurrentEmployee(null);
    setCompanyData(null);
  };

  useEffect(() => {
    if (!user) {
      console.log("There is no user, navigating to login");

      clearData();
      setFetchingData(false);
      navigate("/login");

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
        setFetchingData(true);
      }
    }
  }, [navigate, user]);

  const isLoading = loading || !fetchingData;

  if (isLoading) {
    return <LoadingOverlay visible />;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: isLoading,
        currentEmployee,
        companyData,
      }}
    >
      {JSON.stringify(currentEmployee)}
      {JSON.stringify(companyData)}
      {JSON.stringify(user)}

      {children}
    </AuthContext.Provider>
  );
};
