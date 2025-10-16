import { fetchCategories } from "../api/category";
import { useAuth } from "../context/useAuth";
import { useQuery } from "@tanstack/react-query";

export function useCategories() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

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
