import { fetchTables } from "../api/tables";
import uniq from "lodash-es/uniq";
import { useAuth } from "../context/useAuth";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

export function useTables() {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

  const {
    data: tables,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["tables", companyId],
    queryFn: () => fetchTables({ companyId: companyId! }),
    enabled: !!companyId,
  });

  const tableLocations = useMemo(
    () => uniq(tables?.map((table) => table.location)) as string[],
    [tables]
  );

  return { tables, isLoading, refetch, tableLocations };
}
