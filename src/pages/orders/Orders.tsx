import { LoadingOverlay, Select } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";

import type { Order } from "../../types/order";
import OrderChart from "./components/OrderChart";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import OrderTable from "./views/OrderTable";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";
import { fetchOrders } from "../../api/orders";
import { firebasTimeStampToDate } from "../../utils/firebaseTimeStampToDate";
import { groupBy } from "lodash-es";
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
  const [selectedYear, setSelectedYear] = useState<string>(
    new Date().getFullYear().toString()
  );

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

  const filterOrdersBySelectedYear = (order: Order) =>
    firebasTimeStampToDate(order.createdAt).getFullYear().toString() ===
    selectedYear;

  const filteredOrders =
    orders && searchTerm
      ? matchSorter(
          orders.filter((order) => filterOrdersBySelectedYear(order)),
          searchTerm,
          {
            keys: ["table.name", "status"],
          }
        )
      : orders?.filter((order) => filterOrdersBySelectedYear(order)) || [];

  const years = useMemo(() => {
    return Object.keys(
      groupBy(orders, (order) =>
        firebasTimeStampToDate(order.createdAt).getFullYear().toString()
      )
    );
  }, [orders]);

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
          onChange={(year) => year && setSelectedYear(year)}
          data={years.length > 0 ? years : ["No orders found"]}
        />
      </div>

      {orders && orders.length > 0 && (
        <OrderChart orders={orders} selectedYear={selectedYear} />
      )}

      <div className="relative p-6">
        {isLoading ? (
          <LoadingOverlay visible={isLoading} />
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
