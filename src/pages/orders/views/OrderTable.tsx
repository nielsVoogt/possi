import { DataTable, type DataTableColumn } from "mantine-datatable";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import type { Order } from "../../../types/order";
import { formatFirestoreDate } from "../../../utils/formatFirestoreDate";
import { formatPrice } from "../../../utils/formatPrice";

interface OrderTableProps {
  setSelectedOrder: React.Dispatch<React.SetStateAction<Order | null>>;
  filteredOrders: Order[];
  searchTerm: string;
}

const OrderTable = ({
  filteredOrders,
  setSelectedOrder,
  searchTerm,
}: OrderTableProps) => {
  const columns: DataTableColumn<Order>[] = [
    {
      accessor: "table",
      width: "20%",
      render: (order: Order) => <>{order.table.name}</>,
    },
    {
      accessor: "totalAmount",
      title: "Total Amount",
      width: "20%",
      render: (order: Order) => `${formatPrice(order.totalAmount)}`,
    },
    { accessor: "status", title: "Status", width: "20%" },
    {
      accessor: "createdAt",
      title: "Created At",
      width: "20%",
      render: (order: Order) => (
        <>{order.createdAt && formatFirestoreDate(order.createdAt)}</>
      ),
    },
  ];

  return (
    <div className="relative">
      {filteredOrders.length === 0 ? (
        <EmptyMessage
          subtitle={
            searchTerm !== ""
              ? "No orders match your search criteria."
              : "No orders have been created yet."
          }
          heading="No orders found"
          isEmptySearchResult
        />
      ) : (
        <DataTable
          withTableBorder
          borderRadius="sm"
          striped
          highlightOnHover
          records={filteredOrders}
          columns={columns}
          onRowClick={({ record }) => setSelectedOrder(record as Order)}
        />
      )}
    </div>
  );
};

export default OrderTable;
