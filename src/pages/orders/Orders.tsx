import { LoadingOverlay, Select } from "@mantine/core";
import { useEffect, useState } from "react";

import type { Order } from "../../types/order";
import OrderChart from "./components/OrderChart";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import OrderTableWrapper from "./views/OrderTableWrapper";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import { matchSorter } from "match-sorter";
import { useDisclosure } from "@mantine/hooks";
import useOrders from "./hooks/useOrders";

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const { orders, isLoading, selectedYear, setSelectedYear } = useOrders();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [opened, { open, close }] = useDisclosure(false);

  useEffect(() => {
    if (selectedOrder) {
      open();
    }
  }, [selectedOrder, open]);

  const handleClose = () => {
    setSelectedOrder(null);
    close();
  };

  const filteredOrders =
    orders && searchTerm
      ? matchSorter(orders, searchTerm, {
          keys: ["table.name", "status"],
        })
      : orders || [];

  return (
    <>
      <PageHeader title="Orders" subtitle="View and manage your orders" />

      <div className="flex flex-col h-[calc(100vh-96px)]">
        <div className="flex items-center justify-between p-5 border-b border-b-white/20">
          <SearchField
            placeholder="Search orders..."
            setSearchTerm={setSearchTerm}
            searchTerm={searchTerm}
          />
          <Select
            size="sm"
            value={selectedYear}
            checkIconPosition="right"
            onChange={(year) => year && setSelectedYear(year)}
            data={["2024", "2025", "2026"]}
          />
        </div>

        <div className="relative h-full">
          {isLoading ? (
            <LoadingOverlay visible={isLoading} />
          ) : (
            <div className="grid grid-rows-[200px_1fr] gap-5 p-5 flex-1 h-full">
              {orders && orders.length > 0 && (
                <OrderChart orders={orders} selectedYear={selectedYear} />
              )}

              <OrderTableWrapper
                filteredOrders={filteredOrders}
                setSelectedOrder={setSelectedOrder}
                searchTerm={searchTerm}
              />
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
