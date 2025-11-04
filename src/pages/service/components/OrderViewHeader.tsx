import { Button } from "@mantine/core";
import { ChevronLeft } from "lucide-react";
import { useServiceStore } from "../store/serviceStore";

const OrderViewHeader = () => {
  const { selectedTable, setSelectedTable } = useServiceStore();

  if (!selectedTable) {
    return null;
  }

  return (
    <div className="p-6 border-b border-white/20">
      <div className="flex items-center gap-5">
        <Button
          variant="primary"
          onClick={() => setSelectedTable(null)}
          className="flex items-center justify-center w-12 h-12 p-0"
        >
          <ChevronLeft />
        </Button>
        <div className="leading-none">
          <h2 className="text-xl font-medium">{selectedTable.name}</h2>
          <div className="text-sm opacity-70">
            Seats {selectedTable.capacity}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderViewHeader;
