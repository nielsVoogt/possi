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
  const { orders, isLoading } = useOrders();

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>(
    new Date().getFullYear().toString()
  );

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

  const ordersByYear = orders?.filter((order) => {
    if (!order.updatedAt) return false;
    const updatedAtYear = new Date(
      (order.updatedAt.seconds || 0) * 1000
    ).getFullYear();
    return updatedAtYear.toString() === selectedYear;
  });

  const filteredOrders =
    orders && searchTerm
      ? matchSorter(ordersByYear ?? [], searchTerm, {
          keys: ["table.name", "status"],
        })
      : ordersByYear || [];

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
              <OrderChart orders={orders ?? []} selectedYear={selectedYear} />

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
