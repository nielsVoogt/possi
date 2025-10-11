import { FirestoreError, collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

import type { Category } from "../../../../types/category";
import { db } from "../../../../firebase";
import { useAuth } from "../../../../context/useAuth";

const useCategories = () => {
  const { companyData } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!companyData?.id) {
      setLoading(false);
      return;
    }

    console.log("fetching categories for company", companyData.id);

    const categoriesRef = collection(
      db,
      "companies",
      companyData.id,
      "categories"
    );

    setLoading(true);
    const unsubscribe = onSnapshot(
      categoriesRef,
      (snapshot) => {
        const updatedCategories = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as unknown as Category[];
        setCategories(updatedCategories);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching categories:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [companyData?.id]);

  return { categories, loading, error };
};

export default useCategories;
