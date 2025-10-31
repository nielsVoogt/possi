import { fetchEmployees } from "../api/employees";
import { useAuth } from "../context/useAuth";
import { useQuery } from "@tanstack/react-query";

export function useEmployees() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  return useQuery({
    queryKey: ["employees", companyId],
    queryFn: () => fetchEmployees({ companyId: companyId! }),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
