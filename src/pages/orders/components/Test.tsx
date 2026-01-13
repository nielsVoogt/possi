/* eslint-disable @typescript-eslint/no-explicit-any */

import { AgGridReact } from "ag-grid-react";
import { colorSchemeDark, themeQuartz, type ColDef } from "ag-grid-community";
import type { Order } from "../../../types/order";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import { formatFirestoreDate } from "../../../utils/formatFirestoreDate";
import { formatPrice } from "../../../utils/formatPrice";

const Test = ({
  filteredOrders,
  searchTerm,
}: {
  filteredOrders: Order[];
  searchTerm: string;
}) => {
  const colDefs: ColDef[] = [
    {
      field: "table",
      headerName: "Table name",
      cellRenderer: (data: any) => <>{data.value.name}</>,
    },
    {
      field: "orderLines",
      headerName: "Products",
      cellRenderer: (data: any) => <>{data.value.length}</>,
    },
    {
      field: "subtotalAmount",
      headerName: "Subtotal",
      valueFormatter: (data: any) => `${formatPrice(data.value)}`,
    },
    {
      field: "vatAmount",
      headerName: "VAT",
      valueFormatter: (data: any) => `${formatPrice(data.value)}`,
    },
    {
      field: "totalAmount",
      headerName: "Total",
      valueFormatter: (data: any) => `${formatPrice(data.value)}`,
    },
    {
      field: "updatedAt",
      headerName: "Updated At",
      valueFormatter: (data: any) =>
        data.value && formatFirestoreDate(data.value),
    },
    {
      field: "status",
      headerName: "Status",
    },
  ];

  const defaultColDef = {
    flex: 1,
  };

  return (
    <div
      style={{ width: "100%", height: "100%" }}
      className="ag-theme-alpine-dark"
    >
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
        <AgGridReact
          rowData={filteredOrders}
          columnDefs={colDefs}
          theme={themeQuartz.withPart(colorSchemeDark)}
          defaultColDef={defaultColDef}
          onRedoEnded={(event) =>
            console.log("Redo Ended:", event.context.data)
          }
          paginationAutoPageSize={true}
        />
      )}
    </div>
  );
};

export default Test;
