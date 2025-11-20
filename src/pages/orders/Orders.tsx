import { useEffect, useState } from "react";

import type { Order } from "../../types/order";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import OrderTable from "./views/OrderTable";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import { fetchOrders } from "../../api/orders";
import { matchSorter } from "match-sorter";
import { useAuth } from "../../context/useAuth";
import { useDisclosure } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";

const Orders = () => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;
  const [searchTerm, setSearchTerm] = useState<string>("");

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

  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", companyId],
    queryFn: () => fetchOrders({ companyId: companyId! }),
    enabled: !!companyId,
  });

  const filteredOrders =
    orders && searchTerm
      ? matchSorter(orders, searchTerm, { keys: ["table.name", "status"] })
      : orders || [];

  return (
    <>
      <PageHeader title="Orders" subtitle="View and manage your orders" />

      <div className="flex flex-col gap-6 p-6">
        <SearchField
          placeholder="Search orders..."
          setSearchTerm={setSearchTerm}
          searchTerm={searchTerm}
        />

        {isLoading ? (
          <div>Loading orders...</div>
        ) : (
          <OrderTable
            filteredOrders={filteredOrders}
            setSelectedOrder={setSelectedOrder}
            searchTerm={searchTerm}
          />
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
