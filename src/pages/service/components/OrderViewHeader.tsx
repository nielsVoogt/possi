import { Button, LoadingOverlay } from "@mantine/core";
import { deleteOrder, updateOrder } from "../../../api/orders";

import { ChevronLeft } from "lucide-react";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";
import { useState } from "react";

const OrderViewHeader = () => {
  const { selectedTable, setSelectedTable } = useServiceStore();
  const { companyData } = useAuth();
  const { order, clearCart } = useCartStore();

  const [loading, setLoading] = useState<boolean>(false);

  if (!selectedTable) {
    return null;
  }

  const handleOnBackClick = async () => {
    if (selectedTable?.orderId && companyData?.id) {
      setLoading(true);

      await updateOrder({
        companyId: companyData?.id,
        orderId: selectedTable.orderId,
        order,
      });

      if (order.orderLines.length === 0 && selectedTable.id) {
        await deleteOrder({
          companyId: companyData.id,
          orderId: selectedTable.orderId,
          tableId: selectedTable.id,
        });
      }
    }

    setSelectedTable(null);
    setLoading(false);
    clearCart();
  };

  return (
    <>
      <LoadingOverlay visible={loading} />
      <div className="flex items-center h-20 px-4 border-b border-white/20">
        <div className="flex items-center gap-5">
          <Button
            variant="primary"
            onClick={handleOnBackClick}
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
    </>
  );
};

export default OrderViewHeader;
