import LoggedInAs from "../../components/loggedInAs/LoggedInAs";
import { ScrollArea } from "@mantine/core";
import ServiceCart from "./cart/ServiceCart";
import ServiceCategories from "./categories/ServiceCategories";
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
      <div className="flex flex-row items-center h-20 p-6 border-b border-white/20">
        <div className="flex divide-x divide-white/40">
          <div className="pr-4">
            <h1 className="flex text-5xl font-bold text-white">POSSI</h1>
          </div>
          <div className="flex items-center pl-4">
            <LoggedInAs />
          </div>
        </div>
      </div>
      <div className="relative flex-1">
        {!selectedTable ? (
          <ServiceTables />
        ) : (
          <div className="grid grid-cols-[1fr_450px] h-full">
            <div className="flex flex-col border-r border-white/20">
              <div className="p-6 border-b border-white/20">
                <button
                  className="block"
                  onClick={() => setSelectedTable(null)}
                >
                  Back to tables
                </button>
              </div>
              <div className="grid grid-cols-[180px_1fr] flex-1">
                <div className="relative flex-1 border-r border-white/20">
                  <ScrollArea
                    className="absolute top-0 bottom-0 left-0 right-0"
                    type="always"
                    h="100%"
                  >
                    <ServiceCategories />
                  </ScrollArea>
                </div>
                <div className="relative flex-1">
                  <ScrollArea
                    className="absolute top-0 bottom-0 left-0 right-0"
                    type="always"
                    h="100%"
                  >
                    <ServiceProducts />
                  </ScrollArea>
                </div>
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
