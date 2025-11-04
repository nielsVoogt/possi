import { fetchCategories } from "../api/category";
import { useAuth } from "../context/useAuth";
import { useQuery } from "@tanstack/react-query";

export function useCategories() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const {
    data: categories,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["categories", companyId],
    queryFn: () => fetchCategories(companyId!),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  function getActiveCategoryById(categoryId: string) {
    if (categoryId) {
      return categories?.find((cat) => cat.id === categoryId) || null;
    }
  }

  return { categories, isLoading, getActiveCategoryById, refetch };
}
