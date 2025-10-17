import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
import ServiceProducts from "./products/ServiceProducts";
import ServiceTables from "./tables/ServiceTables";
import { useCategories } from "../../hooks/useCategories";
import { useProducts } from "./hooks/useProducts";
import { useServiceStore } from "./store/serviceStore";

const Service = () => {
  const { loadingProducts } = useProducts();
  const { isLoading: loadingCategories } = useCategories();
  const { selectedTable } = useServiceStore();

  return (
    <div>
      <h1>Service Page</h1>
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
