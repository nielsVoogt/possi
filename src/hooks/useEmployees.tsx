import { fetchEmployees } from "../api/employees";
import { useQuery } from "@tanstack/react-query";

export function useEmployees(companyId?: string) {
  return useQuery({
    queryKey: ["employees", companyId],
    queryFn: () => fetchEmployees(companyId!),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
