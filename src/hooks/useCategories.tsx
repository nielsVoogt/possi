import { fetchCategories } from "../api/category";
import { useQuery } from "@tanstack/react-query";

export function useCategories(companyId?: string) {
  return useQuery({
    queryKey: ["categories", companyId],
    queryFn: () => fetchCategories(companyId!),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
