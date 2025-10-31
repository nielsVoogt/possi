import { DataTable, type DataTableColumn } from "mantine-datatable";
import { fetchOrders } from "../../api/orders";
import { useAuth } from "../../context/useAuth";
import { useQuery } from "@tanstack/react-query";
import type { Order } from "../../types/order";
import { formatFirestoreDate } from "../../utils/formatFirestoreDate";
import { useEffect, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";
import PageHeader from "../../components/pageHeader/PageHeader";
import SearchField from "../../components/searchField/SearchField";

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

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <PageHeader title="Orders" subtitle="View and manage your orders" />

      <div className="flex flex-col gap-6 p-6">
        <SearchField
          placeholder="Search orders..."
          setSearchTerm={setSearchTerm}
          searchTerm={searchTerm}
        />

        <DataTable
          withTableBorder
          borderRadius="sm"
          striped
          highlightOnHover
          records={orders || []}
          columns={columns}
          onRowClick={({ record }) => setSelectedOrder(record as Order)}
        />
      </div>
      <OrderDetailDrawer
        opened={opened}
        close={handleClose}
        order={selectedOrder}
      />
    </>
  );
};

export default Orders;

const columns: DataTableColumn<Order>[] = [
  { accessor: "id", hidden: true },
  { accessor: "table", render: (order: Order) => <>{order.table.name}</> },
  {
    accessor: "totalAmount",
    title: "Total Amount",
    render: (order: Order) => `$${order.totalAmount.toFixed(2)}`,
  },
  { accessor: "status", title: "Status" },
  {
    accessor: "createdAt",
    title: "Created At",
    render: (order: Order) => (
      <>{order.createdAt && formatFirestoreDate(order.createdAt)}</>
    ),
  },
];
