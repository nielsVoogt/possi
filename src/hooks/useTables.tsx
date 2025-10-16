import { fetchTables } from "../api/tables";
import { useAuth } from "../context/useAuth";
import { useQuery } from "@tanstack/react-query";

export function useTables() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  return useQuery({
    queryKey: ["tables", companyId],
    queryFn: () => fetchTables({ companyId: companyId! }),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
