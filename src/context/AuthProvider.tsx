import { useQuery, useQueryClient } from "@tanstack/react-query";

import { AuthContext } from "./AuthContext";
import type { Company } from "../types/company";
import type { Employee } from "../types/employee";
import { LoadingOverlay } from "@mantine/core";
import { auth } from "../firebase";
import { fetchCompanyData } from "../api/company";
import { fetchUser } from "../api/user";
import { useAuthState } from "react-firebase-hooks/auth";
import { useEffect } from "react";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, authLoading] = useAuthState(auth);
  const queryClient = useQueryClient();

  // 🔹 Clear React Query cache on sign-out
  useEffect(() => {
    if (!user) {
      queryClient.clear();
    }
  }, [user, queryClient]);

  // 🔹 Step 1: Fetch user document (depends on Firebase user)
  const userQuery = useQuery({
    queryKey: ["user", user?.uid],
    queryFn: () => fetchUser(user!.uid),
    enabled: !!user,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  // 🔹 Step 2: Fetch company data (depends on fetched user)
  const companyQuery = useQuery({
    queryKey: ["company", userQuery.data?.companyId],
    queryFn: () => fetchCompanyData(userQuery.data!.companyId),
    enabled: !!userQuery.data?.companyId,
    staleTime: Infinity,
    gcTime: Infinity,
  });

  // 🔹 Derive employee
  const currentEmployee: Employee | null =
    companyQuery.data?.employees?.find((emp) => emp.userId === user?.uid) ??
    null;

  const isLoading =
    authLoading || userQuery.isLoading || companyQuery.isLoading;

  if (isLoading) {
    return <LoadingOverlay visible />;
  }

  // 🔹 Handle unauthenticated state
  if (!user) {
    return (
      <AuthContext.Provider
        value={{
          user: null,
          loading: false,
          currentEmployee: null,
          companyData: null,
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  }

  // 🔹 Handle errors (optional)
  if (userQuery.error || companyQuery.error) {
    console.error(userQuery.error ?? companyQuery.error);
    return <p>Error loading account data.</p>;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading: false,
        currentEmployee,
        companyData: companyQuery.data as Company,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
