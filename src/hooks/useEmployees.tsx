import { fetchEmployees } from "../api/employees";
import { useAuth } from "../context/useAuth";
import { useQuery } from "@tanstack/react-query";

export function useEmployees() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const {
    data: employees,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["employees", companyId],
    queryFn: () => fetchEmployees({ companyId: companyId! }),
    enabled: !!companyId,
  });

  return { employees, isLoading, refetch };
}
