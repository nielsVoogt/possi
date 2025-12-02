import { LoadingOverlay } from "@mantine/core";
import { useElementSize } from "@mantine/hooks";
import { useState, useEffect } from "react";
import OrderTable, { type OrderTableProps } from "./OrderTable";

const OrderTableWrapper = ({
  filteredOrders,
  setSelectedOrder,
  searchTerm,
}: Omit<OrderTableProps, "pageSize" | "height">) => {
  const { ref, height } = useElementSize();
  const [pageSize, setPageSize] = useState<number | null>(null);

  useEffect(() => {
    if (height && height > 0) {
      const calculatedPageSize = Math.floor(height / 40);
      setPageSize(calculatedPageSize);
    }
  }, [height]);

  return (
    <div className="relative h-full " ref={ref}>
      {!pageSize || !height ? (
        <LoadingOverlay visible={true} />
      ) : (
        <OrderTable
          setSelectedOrder={setSelectedOrder}
          filteredOrders={filteredOrders}
          pageSize={pageSize || 10}
          searchTerm={searchTerm}
          height={height}
        />
      )}
    </div>
  );
};

export default OrderTableWrapper;
