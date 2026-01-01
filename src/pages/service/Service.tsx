import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";

import OrderViewHeader from "./components/OrderViewHeader";
import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
import ServiceHeader from "./components/ServiceHeader";
import ServiceProducts from "./products/ServiceProducts";
import ServiceTables from "./tables/ServiceTables";
import { useCategories } from "../../hooks/useCategories";
import { useProducts } from "./hooks/useProducts";
import { useServiceStore } from "./store/serviceStore";

const Service = () => {
  const { selectedTable } = useServiceStore();

  // This is actually not that great, we force a trigger for fetching by calling this hook
  const { isLoading: loadingCategories } = useCategories();
  const { isLoading: loadingProducts } = useProducts();

  return (
    <div className="flex flex-col h-screen">
      <ServiceHeader />

      {!selectedTable ? (
        <ServiceTables />
      ) : (
        <div className="grid grid-cols-[1fr_450px] h-full">
          <div className="flex flex-col border-r border-white/20">
            <OrderViewHeader />

            <div className="grid grid-cols-[200px_1fr] flex-1">
              <ServiceCategories loading={loadingCategories} />
              <ServiceProducts loading={loadingProducts} />
            </div>
          </div>

          <ServiceCart key={selectedTable?.orderId} />
        </div>
      )}
    </div>
  );
};
export default Service;
