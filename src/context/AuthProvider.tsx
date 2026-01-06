import { useQuery, useQueryClient } from "@tanstack/react-query";

import { AuthContext } from "./AuthContext";
import type { Company } from "../types/company";
import type { Employee } from "../types/employee";
import ErrorPage from "../pages/error/ErrorPage";
import { LoadingOverlay } from "@mantine/core";
import { auth } from "../firebase";
import { fetchCompanyData } from "../api/company";
import { fetchUser } from "../api/user";
import { useAuthState } from "react-firebase-hooks/auth";
import { useEffect } from "react";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, authLoading] = useAuthState(auth);
  const queryClient = useQueryClient();

  // Clear React Query cache on sign-out
  useEffect(() => {
    if (!user) {
      queryClient.clear();
    }
  }, [user, queryClient]);

  // Fetch user document (depends on Firebase user)
  const userQuery = useQuery({
    queryKey: ["user", user?.uid],
    queryFn: () => fetchUser(user!.uid),
    enabled: !!user,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  // Fetch company data (depends on fetched user)
  const companyQuery = useQuery({
    queryKey: ["company", userQuery.data?.companyId],
    queryFn: () => fetchCompanyData(userQuery.data!.companyId),
    enabled: !!userQuery.data?.companyId,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  // Derive employee
  const currentEmployee: Employee | null =
    companyQuery.data?.employees?.find((emp) => emp.userId === user?.uid) ??
    null;

  const fetchingData = userQuery.isLoading || companyQuery.isLoading;

  // Handle errors
  if (userQuery.error || companyQuery.error) {
    console.error(userQuery.error ?? companyQuery.error);
    return (
      <ErrorPage
        title="Something went wrong"
        message="There was a error loading account data."
      />
    );
  }

  // if (authLoading) {
  //   console.log("authLoading LoadingOverlay");
  //   return <LoadingOverlay visible={true} />;
  // }

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
        loading: authLoading || fetchingData,
        currentEmployee: currentEmployee ?? null,
        companyData: (companyQuery.data as Company) ?? null,
      }}
    >
      <LoadingOverlay visible={authLoading || fetchingData} />
      {children}
    </AuthContext.Provider>
  );
};
