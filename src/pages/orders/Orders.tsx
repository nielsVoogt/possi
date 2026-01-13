import { LoadingOverlay, Select } from "@mantine/core";
import { useEffect, useState } from "react";

import type { Order } from "../../types/order";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import Test from "./components/Test";
import { matchSorter } from "match-sorter";
import { useDisclosure } from "@mantine/hooks";
import useOrders from "./hooks/useOrders";

const Orders = () => {
  const { isLoading, selectedYear, setSelectedYear, orders } = useOrders();
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [opened, { open, close }] = useDisclosure(false);

  useEffect(() => {
    if (selectedOrder) open();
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
            data={["2025", "2026"]}
          />
        </div>

        <div className="relative h-full">
          {isLoading ? (
            <LoadingOverlay visible={isLoading} />
          ) : (
            <div className="flex-1 h-full p-5">
              <Test
                filteredOrders={filteredOrders}
                setSelectedOrder={setSelectedOrder}
                searchTerm={searchTerm}
              />
              {/* <OrderTableWrapper
                filteredOrders={filteredOrders}
                setSelectedOrder={setSelectedOrder}
                
              /> */}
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
