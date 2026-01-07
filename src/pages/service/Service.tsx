import ServiceHeader from "./components/ServiceHeader";
import ServiceOrder from "./ServiceOrder";
import ServiceTables from "./ServiceTables";
import TabFilter from "../../components/tabFilter/TabFilter";
import { useServiceStore } from "./store/serviceStore";
import { useState } from "react";
import { useTables } from "../../hooks/useTables";

const Service = () => {
  const { selectedTable } = useServiceStore();
  const { tableLocations } = useTables();
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-screen">
      <ServiceHeader />

      {!selectedTable ? (
        <>
          <TabFilter
            setSelected={setSelectedLocation}
            selected={selectedLocation}
            tabs={tableLocations}
            lg
          />
          <ServiceTables selectedLocation={selectedLocation} />
        </>
      ) : (
        <ServiceOrder />
      )}
    </div>
  );
};
export default Service;
