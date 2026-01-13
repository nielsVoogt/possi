import { fetchOrders } from "../../../api/orders";
import { matchSorter } from "match-sorter";
import { useAuth } from "../../../context/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const useOrders = () => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const [selectedYear, setSelectedYear] = useState<string>("2025");

  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", companyId, selectedYear],
    queryFn: () => fetchOrders({ companyId: companyId!, year: selectedYear }),
    enabled: !!companyId,
  });

  return {
    orders,
    isLoading,
    selectedYear,
    setSelectedYear,
  };
};

export default useOrders;
