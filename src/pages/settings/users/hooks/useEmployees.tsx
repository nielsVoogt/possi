import { FirestoreError, collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

import type { Employee } from "../../../../types/company";
import { db } from "../../../../firebase";
import { useAuth } from "../../../../context/useAuth";

const useEmployees = () => {
  const { companyData } = useAuth();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!companyData?.id) {
      setLoading(false);
      return;
    }

    const employeesRef = collection(
      db,
      "companies",
      companyData.id,
      "employees"
    );

    setLoading(true);
    const unsubscribe = onSnapshot(
      employeesRef,
      (snapshot) => {
        const updatedEmployees = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as unknown as Employee[];
        setEmployees(updatedEmployees);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching employees:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [companyData?.id]);

  return { employees, loading, error };
};

export default useEmployees;
