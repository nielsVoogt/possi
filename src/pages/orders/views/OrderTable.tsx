import { DataTable, type DataTableColumn } from "mantine-datatable";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import type { Order } from "../../../types/order";
import { formatFirestoreDate } from "../../../utils/formatFirestoreDate";
import { formatPrice } from "../../../utils/formatPrice";
import { useState } from "react";

export interface OrderTableProps {
  setSelectedOrder: React.Dispatch<React.SetStateAction<Order | null>>;
  filteredOrders: Order[];
  searchTerm: string;
  pageSize: number;
  height: number;
}

const OrderTable = ({
  filteredOrders,
  setSelectedOrder,
  searchTerm,
  height,
  pageSize,
}: OrderTableProps) => {
  // const { ref, height } = useElementSize();

  const [page, setPage] = useState(1);
  // const DEFAULT_PAGE_SIZE = height / 40 > 0 ? Math.floor(height / 40) : 10;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const pageData = filteredOrders.slice(start, end);

  const columns: DataTableColumn<Order>[] = [
    {
      accessor: "table",
      title: "Table name",
      width: "14%",
      render: (order: Order) => <>{order.table.name}</>,
    },

    {
      accessor: "orderLines",
      title: "Products",
      width: "14%",
      render: (order: Order) => <>{order.orderLines.length}</>,
    },
    {
      accessor: "subtotalAmount",
      title: "Subtotal",
      width: "14%",
      render: (order: Order) => `${formatPrice(order.subtotalAmount)}`,
    },
    {
      accessor: "vatAmount",
      title: "VAT",
      width: "14%",
      render: (order: Order) => `${formatPrice(order.vatAmount)}`,
    },
    {
      accessor: "totalAmount",
      title: "Total",
      width: "14%",
      render: (order: Order) => `${formatPrice(order.totalAmount)}`,
    },
    {
      accessor: "createdAt",
      title: "Created At",
      width: "14%",
      render: (order: Order) => (
        <>{order.createdAt && formatFirestoreDate(order.createdAt)}</>
      ),
    },
    { accessor: "status", title: "Status", width: "14%", textAlign: "right" },
  ];

  return (
    <>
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
          height={height ? `${height}px` : 0}
          withTableBorder
          borderRadius="sm"
          striped
          highlightOnHover
          records={pageData}
          columns={columns}
          onRowClick={({ record }) => setSelectedOrder(record as Order)}
          totalRecords={filteredOrders.length}
          recordsPerPage={pageSize}
          page={page}
          onPageChange={setPage}
        />
      )}
    </>
  );
};

export default OrderTable;
