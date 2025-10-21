import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
import ServiceProducts from "./products/ServiceProducts";
import ServiceTables from "./tables/ServiceTables";
import { useCategories } from "../../hooks/useCategories";
import { useEffect } from "react";
import { useProducts } from "./hooks/useProducts";
import { useServiceStore } from "./store/serviceStore";

const Service = () => {
  const { loadingProducts } = useProducts();
  const { isLoading: loadingCategories } = useCategories();
  const { selectedTable, setSelectedTable } = useServiceStore();

  useEffect(() => {
    setSelectedTable(null);
  }, [setSelectedTable]);

  return (
    <div className="relative flex text-black">
      <ServiceTables />

      <div>
        {loadingProducts || loadingCategories ? (
          <div>Loading...</div>
        ) : (
          <>
            <ServiceCategories />
            <ServiceProducts />
          </>
        )}
      </div>

      <ServiceCart key={selectedTable?.orderId} />
    </div>
  );
};
export default Service;
