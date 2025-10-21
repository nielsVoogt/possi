import { DataTable, type DataTableColumn } from "mantine-datatable";
import { fetchOrders } from "../../api/orders";
import { useAuth } from "../../context/useAuth";
import { useQuery } from "@tanstack/react-query";
import type { Order } from "../../types/order";
import { formatFirestoreDate } from "../../utils/formatFirestoreDate";
import { useEffect, useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import OrderDetailDrawer from "./components/OrderDetailsDrawer";

const Orders = () => {
  const { companyData } = useAuth();
  const companyId = companyData?.id;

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
    <div className="flex flex-col page-container bg-amber-200">
      <h2>Orders</h2>
      <div className="flex-1 p-5">
        <DataTable
          withTableBorder
          borderRadius="md"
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
    </div>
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
