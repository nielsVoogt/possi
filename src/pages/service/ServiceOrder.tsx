import OrderViewHeader from "./components/OrderViewHeader";
import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
import ServiceProducts from "./products/ServiceProducts";
import { useCategories } from "../../hooks/useCategories";
import { useProducts } from "./hooks/useProducts";
import { useServiceStore } from "./store/serviceStore";

const ServiceOrder = () => {
  const { selectedTable } = useServiceStore();

  // This is actually not that great, we force a trigger for fetching by calling this hook
  const { isLoading: loadingCategories } = useCategories();
  const { isLoading: loadingProducts } = useProducts();

  return (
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
  );
};
export default ServiceOrder;
