import { FirestoreError, collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

import type { Table } from "../../../types/table";
import { db } from "../../../firebase";
import { useAuth } from "../../../context/useAuth";
import { useServiceStore } from "../store/serviceStore";

// Opting for a subscription-based approach using Firestore's onSnapshot, instead of react-query
// This allows real-time updates to the tables data without manual refetching

const useServiceTables = () => {
  const { companyData } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  const setTables = useServiceStore((state) => state.setTables);

  useEffect(() => {
    if (!companyData?.id) {
      setIsLoading(false);
      return;
    }

    const tablesRef = collection(db, "companies", companyData.id, "tables");

    setIsLoading(true);

    const unsubscribe = onSnapshot(
      tablesRef,
      (snapshot) => {
        console.log(
          "Tables snapshot received with",
          snapshot.size,
          "documents"
        );
        const updatedTables = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as unknown as Table[];
        setTables(updatedTables);
        setIsLoading(false);
      },
      (err) => {
        console.error("Error fetching tables:", err);
        setError(err);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyData?.id]);

  return { isLoading, error };
};

export default useServiceTables;
