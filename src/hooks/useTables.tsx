import { fetchTables } from "../api/tables";
import { useAuth } from "../context/useAuth";
import { useQuery } from "@tanstack/react-query";

export function useTables() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  return useQuery({
    queryKey: ["tables", companyId],
    queryFn: () => fetchTables({ companyId: companyId! }),
    enabled: !!companyId,
  });
}
