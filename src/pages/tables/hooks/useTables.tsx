import { FirestoreError, collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

import type { Table } from "../../../types/table";
import { db } from "../../../firebase";
import { useAuth } from "../../../context/useAuth";

const useTables = () => {
  const { companyData } = useAuth();
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!companyData?.id) {
      setLoading(false);
      return;
    }

    const tablesRef = collection(db, "companies", companyData.id, "tables");

    setLoading(true);
    const unsubscribe = onSnapshot(
      tablesRef,
      (snapshot) => {
        const updatedTables = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as unknown as Table[];
        setTables(updatedTables);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching tables:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [companyData?.id]);

  return { tables, loading, error };
};

export default useTables;
