import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";

import OrderViewHeader from "./components/OrderViewHeader";
import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
import ServiceHeader from "./components/ServiceHeader";
import ServiceProducts from "./products/ServiceProducts";
import ServiceTables from "./tables/ServiceTables";
import type { Table } from "../../types/table";
import { db } from "../../firebase";
import { useAuth } from "../../context/useAuth";
import { useServiceStore } from "./store/serviceStore";

const Service = () => {
  const { selectedTable, setSelectedTable } = useServiceStore();
  const { companyData } = useAuth();
  const [loadingTables, setLoadingTables] = useState<boolean>(true);

  const setTables = useServiceStore((state) => state.setTables);

  useEffect(() => {
    // Opting for a subscription-based approach using Firestore's onSnapshot, instead of react-query
    // This allows real-time updates to the tables data without manual refetching

    if (!companyData?.id) {
      setLoadingTables(false);
      return;
    }

    const tablesRef = collection(db, "companies", companyData.id, "tables");

    setLoadingTables(true);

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
        setLoadingTables(false);
      },
      (err) => {
        console.error("Error fetching tables:", err);
        setLoadingTables(false);
      }
    );

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyData?.id]);

  useEffect(() => {
    setSelectedTable(null);
  }, [setSelectedTable]);

  return (
    <div className="flex flex-col h-screen">
      <ServiceHeader />

      <div className="relative flex-1">
        {!selectedTable ? (
          <div className="p-4">
            <ServiceTables loading={loadingTables} />
          </div>
        ) : (
          <div className="grid grid-cols-[1fr_450px] h-full">
            <div className="flex flex-col border-r border-white/20">
              <OrderViewHeader />

              <div className="grid grid-cols-[180px_1fr] flex-1">
                <ServiceCategories />
                <ServiceProducts />
              </div>
            </div>

            <ServiceCart key={selectedTable?.orderId} />
          </div>
        )}
      </div>
    </div>
  );
};
export default Service;
