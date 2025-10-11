import {
  FirestoreError,
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";

import type { Product } from "../../../../types/product";
import { db } from "../../../../firebase";
import { useAuth } from "../../../../context/useAuth";
import { useProductManagement } from "../../context/useProductManagement";

const useProducts = () => {
  const { companyData } = useAuth();
  const { activeCategoryId } = useProductManagement();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  console.log("fetching products for company", products);

  useEffect(() => {
    if (!companyData?.id) {
      setLoading(false);
      return;
    }

    const productsRef = collection(db, "companies", companyData.id, "products");
    const productsQuery = query(
      productsRef,
      where("categoryId", "==", activeCategoryId)
    );

    setLoading(true);
    const unsubscribe = onSnapshot(
      productsQuery,
      (snapshot) => {
        const updatedProducts = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as unknown as Product[];
        setProducts(updatedProducts);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching products:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [activeCategoryId, companyData?.id]);

  return { products, loading, error };
};

export default useProducts;
