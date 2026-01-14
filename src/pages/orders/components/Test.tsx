/* eslint-disable @typescript-eslint/no-explicit-any */

import { AgGridReact } from "ag-grid-react";
import { colorSchemeDark, themeQuartz, type ColDef } from "ag-grid-community";
import type { Order } from "../../../types/order";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import { formatFirestoreDate } from "../../../utils/formatFirestoreDate";
import { formatPrice } from "../../../utils/formatPrice";
import { useEffect, useRef, useState } from "react";
import useOrders from "../hooks/useOrders";
import SearchField from "../../../components/searchField/SearchField";
import { Portal } from "@mantine/core";

const Test = ({
  // searchTerm,
  setSelectedOrder,
}: {
  // searchTerm: string;
  setSelectedOrder: React.Dispatch<React.SetStateAction<Order | null>>;
}) => {
  const gridRef = useRef<AgGridReact>(null);
  const { orders } = useOrders();

  const [searchTerm, setSearchTerm] = useState<string>("");

  const colDefs: ColDef[] = [
    {
      field: "table.name",
      headerName: "Table name",
    },
    {
      field: "orderLines",
      headerName: "Products",
      cellRenderer: (data: any) => <>{data.value.length}</>,
      getQuickFilterText: (params) => {
        return params.value.length;
      },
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
  ];

  useEffect(() => {
    if (gridRef.current?.api && searchTerm === "") {
      gridRef.current.api.setGridOption("quickFilterText", undefined);
      return;
    }

    if (gridRef.current?.api && searchTerm) {
      gridRef.current.api.setGridOption("quickFilterText", searchTerm);
      return;
    }
  }, [searchTerm]);

  return (
    <>
      <Portal target="#portal-target">
        <SearchField
          placeholder="Search orders..."
          setSearchTerm={setSearchTerm}
          searchTerm={searchTerm}
        />
      </Portal>
      <div
        style={{ width: "100%", height: "100%" }}
        className="ag-theme-alpine-dark"
      >
        {orders?.length === 0 ? (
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
            ref={gridRef}
            rowData={orders}
            columnDefs={colDefs}
            theme={themeQuartz.withPart(colorSchemeDark)}
            gridOptions={{
              suppressCellFocus: true,
            }}
            rowHeight={35}
            defaultColDef={{
              flex: 1,
            }}
            onRowClicked={(event) => setSelectedOrder(event.data)}
            paginationAutoPageSize={true}
          />
        )}
      </div>
    </>
  );
};

export default Test;
