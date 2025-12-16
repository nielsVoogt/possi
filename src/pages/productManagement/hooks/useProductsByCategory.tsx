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
  });
};

export default useProductsByCategory;
