import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";

import ScrollableContainer from "./components/ScrollableContainer";
import ServiceTableTile from "./components/ServiceTableTile";
import type { Table } from "../../types/table";
import { db } from "../../firebase";
import { useAuth } from "../../context/useAuth";

interface ServiceTablesProps {
  selectedLocation: string | null;
}

const ServiceTables = ({ selectedLocation }: ServiceTablesProps) => {
  const { companyData } = useAuth();
  const [loadingTables, setLoadingTables] = useState<boolean>(true);
  const [tables, setTables] = useState<Table[]>([]);

  useEffect(() => {
    // Opting for a subscription-based approach using Firestore's onSnapshot, instead of react-query
    // This allows real-time updates to the tables data without manual refetching

    if (!companyData?.id) {
      setLoadingTables(false);
      return;
    }

    const tablesRef = query(
      collection(db, "companies", companyData.id, "tables"),
      orderBy("createdAt", "asc"),
    );

    setLoadingTables(true);

    const unsubscribe = onSnapshot(
      tablesRef,
      (snapshot) => {
        console.log(
          "Tables snapshot received with",
          snapshot.size,
          "documents",
        );

        const updatedTables = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as unknown as Table[];

        setTables(updatedTables);
        setLoadingTables(false);
      },
      (err) => {
        console.error("Error fetching tables:", err);
        setLoadingTables(false);
      },
    );

    return () => unsubscribe();
  }, [companyData?.id]);

  return (
    <ScrollableContainer loading={loadingTables}>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4">
        {tables
          .filter(
            (table) => !selectedLocation || table.location === selectedLocation,
          )
          .map((table: Table) => (
            <ServiceTableTile key={table.id} table={table} />
          ))}
      </ul>
    </ScrollableContainer>
  );
};

export default ServiceTables;
