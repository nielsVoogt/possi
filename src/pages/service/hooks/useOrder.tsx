import { fetchOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServiceStore } from "../store/serviceStore";

const useOrder = () => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const setOrder = useCartStore((state) => state.setOrder);

  const selectedTable = useServiceStore((state) => state.selectedTable);
  const orderId = selectedTable?.orderId;

  // useEffect(() => {
  //   console.log(selectedTable, "selectedTable in useOrder");
  // }, [selectedTable]);

  const { isLoading: loadingOrder, data } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrder({ companyId: companyId!, orderId: orderId! }),
    enabled: !!orderId,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  useEffect(() => {
    if (data) setOrder(data);
  }, [data, setOrder]);

  return { loadingOrder };
};
export default useOrder;
