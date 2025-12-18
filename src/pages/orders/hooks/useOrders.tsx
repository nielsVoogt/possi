import { fetchOrders } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useQuery } from "@tanstack/react-query";

const useOrders = () => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", companyId],
    queryFn: () => fetchOrders({ companyId: companyId! }),
    enabled: !!companyId,
  });

  return { orders, isLoading };
};

export default useOrders;
