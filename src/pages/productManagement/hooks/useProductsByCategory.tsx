import { fetchProductsByCategory } from "../../../api/products";
import { useAuth } from "../../../context/useAuth";
import { useProductManagementStore } from "../store/productManagementStore";
import { useQuery } from "@tanstack/react-query";

const useProductsByCategory = () => {
  const { companyData } = useAuth();
  const { activeCategoryId } = useProductManagementStore();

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
