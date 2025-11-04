import OrderViewHeader from "./components/OrderViewHeader";
import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
import ServiceHeader from "./components/ServiceHeader";
import ServiceProducts from "./products/ServiceProducts";
import ServiceTables from "./tables/ServiceTables";
import { useEffect } from "react";
import { useServiceStore } from "./store/serviceStore";

const Service = () => {
  const { selectedTable, setSelectedTable } = useServiceStore();

  useEffect(() => {
    setSelectedTable(null);
  }, [setSelectedTable]);

  return (
    <div className="flex flex-col h-screen">
      <ServiceHeader />

      <div className="relative flex-1">
        {!selectedTable ? (
          <ServiceTables />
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
