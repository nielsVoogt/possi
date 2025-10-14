import { fetchProducts } from "../api/products";
import { useQuery } from "@tanstack/react-query";

export function useProducts(companyId?: string) {
  return useQuery({
    queryKey: ["products", companyId],
    queryFn: () => fetchProducts(companyId!),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}
