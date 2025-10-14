import { fetchProductsByCategory } from "../../../../api/products";
import { useAuth } from "../../../../context/useAuth";
import { useProductManagement } from "../../context/useProductManagement";
import { useQuery } from "@tanstack/react-query";

const useProductsByCategory = () => {
  const { companyData } = useAuth();
  const { activeCategoryId } = useProductManagement();

  return useQuery({
    queryKey: ["products", activeCategoryId],
    queryFn: () => fetchProductsByCategory(companyData!.id!, activeCategoryId!),
    enabled: !!companyData?.id && !!activeCategoryId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
};

export default useProductsByCategory;
