import { LoadingOverlay, Select } from "@mantine/core";
import { useEffect, useState } from "react";

import type { Order } from "../../types/order";
import OrderChart from "./components/OrderChart";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import OrderTable from "./views/OrderTable";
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

      <div className="flex items-center justify-between p-6 border-b border-b-white/20">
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

      <div className="relative p-6">
        {isLoading ? (
          <LoadingOverlay visible={isLoading} />
        ) : (
          <>
            {orders && orders.length > 0 && (
              <OrderChart orders={orders} selectedYear={selectedYear} />
            )}

            <OrderTable
              filteredOrders={filteredOrders}
              setSelectedOrder={setSelectedOrder}
              searchTerm={searchTerm}
            />
          </>
        )}

        <OrderDetailDrawer
          opened={opened}
          close={handleClose}
          order={selectedOrder}
        />
      </div>
    </>
  );
};

export default Orders;
