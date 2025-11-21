import { fetchOrdersByYear } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const useOrders = () => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const [selectedYear, setSelectedYear] = useState<string>(
    new Date().getFullYear().toString()
  );

  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", companyId, selectedYear],
    queryFn: () =>
      fetchOrdersByYear({ companyId: companyId!, year: selectedYear }),
    enabled: !!companyId,
  });

  return { orders, isLoading, selectedYear, setSelectedYear };
};

export default useOrders;
