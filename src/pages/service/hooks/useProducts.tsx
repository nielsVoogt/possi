import { fetchProducts } from "../../../api/products";
import { useAuth } from "../../../context/useAuth";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServiceStore } from "../store/serviceStore";

export function useProducts() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;
  const setProducts = useServiceStore((state) => state.setProducts);

  const {
    isLoading: loadingProducts,
    data,
    refetch: refetchProducts,
  } = useQuery({
    queryKey: ["products", companyId],
    queryFn: () => fetchProducts(companyId!),
    enabled: !!companyId,
    staleTime: Infinity, // data never considered stale
    gcTime: Infinity, // keep in cache indefinitely (until page reload)
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (data) setProducts(data);
  }, [data, setProducts]);

  return { loadingProducts, refetchProducts };
}
