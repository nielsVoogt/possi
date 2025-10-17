import {
  FirestoreError,
  collection,
  doc,
  onSnapshot,
} from "firebase/firestore";
import { useEffect, useState } from "react";

import type { Order } from "../../../types/order";
import { db } from "../../../firebase";
import { useAuth } from "../../../context/useAuth";

// Opting for a subscription-based approach using Firestore's onSnapshot, instead of react-query
// This allows real-time updates to the order data without manual refetching

const useOrder = ({ orderId }: { orderId?: string }) => {
  const { companyData } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!companyData?.id || !orderId) {
      setIsLoading(false);
      return;
    }

    const orderRef = doc(
      collection(db, "companies", companyData.id, "orders"),
      orderId
    );

    setIsLoading(true);

    const unsubscribe = onSnapshot(
      orderRef,
      (snapshot) => {
        const updatedOrder = snapshot.data() as Order;
        setOrder(updatedOrder);
        setIsLoading(false);
      },
      (err) => {
        console.error("Error fetching order:", err);
        setError(err);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [companyData?.id, orderId]);

  return { order, isLoading, error };
};

export default useOrder;
