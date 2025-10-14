import { fetchTables } from "../api/tables";
import { useQuery } from "@tanstack/react-query";

export function useTables(companyId?: string) {
  return useQuery({
    queryKey: ["tables", companyId],
    queryFn: () => fetchTables(companyId!),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
