import ServiceHeader from "./components/ServiceHeader";
import ServiceOrder from "./ServiceOrder";
import ServiceTables from "./tables/ServiceTables";
import { useServiceStore } from "./store/serviceStore";

const Service = () => {
  const { selectedTable } = useServiceStore();

  return (
    <div className="flex flex-col h-screen">
      <ServiceHeader />

      {!selectedTable ? <ServiceTables /> : <ServiceOrder />}
    </div>
  );
};
export default Service;
