import { LoadingOverlay, Select } from "@mantine/core";
import { useEffect, useState } from "react";

import type { Order } from "../../types/order";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import PageHeader from "../../components/pageHeader/PageHeader";
import Test from "./components/Test";
import { useDisclosure } from "@mantine/hooks";
import useOrders from "./hooks/useOrders";

// import SearchField from "../../components/searchField/SearchField";

const Orders = () => {
  const { isLoading, selectedYear, setSelectedYear } = useOrders();

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  // const [searchTerm, setSearchTerm] = useState<string>("");

  const [opened, { open, close }] = useDisclosure(false);

  useEffect(() => {
    if (selectedOrder) open();
  }, [selectedOrder, open]);

  const handleClose = () => {
    setSelectedOrder(null);
    close();
  };

  return (
    <>
      <PageHeader title="Orders" subtitle="View and manage your orders" />

      <div className="flex flex-col h-[calc(100vh-96px)]">
        <div className="flex items-center justify-between p-5 border-b border-b-white/20">
          <div id="portal-target"></div>
          <Select
            size="sm"
            value={selectedYear}
            checkIconPosition="right"
            onChange={(year) => year && setSelectedYear(year)}
            data={["2025", "2026"]}
          />
        </div>

        <div className="relative h-full">
          {isLoading ? (
            <LoadingOverlay visible={isLoading} />
          ) : (
            <div className="flex-1 h-full p-5">
              <Test setSelectedOrder={setSelectedOrder} />
            </div>
          )}

          <OrderDetailDrawer
            opened={opened}
            close={handleClose}
            order={selectedOrder}
          />
        </div>
      </div>
    </>
  );
};

export default Orders;
