import { deleteOrder, updateOrder } from "../../../api/orders";

import { LoadingOverlay } from "@mantine/core";
import type { Table } from "../../../types/table";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";
import useServiceTables from "../hooks/useServiceTables";

const ServiceTables = () => {
  const { isLoading } = useServiceTables();
  const { companyData } = useAuth();
  const tables = useServiceStore((state) => state.tables);
  const selectedTable = useServiceStore((state) => state.selectedTable);
  const setSelectedTable = useServiceStore((state) => state.setSelectedTable);
  const { order } = useCartStore();

  const handleTableChange = async (table: Table) => {
    if (selectedTable?.orderId && companyData?.id) {
      console.log("Updating order for previous table before switching...");

      await updateOrder({
        companyId: companyData?.id,
        orderId: selectedTable.orderId,
        order,
      });

      if (order.orderLines.length === 0 && selectedTable.id) {
        await deleteOrder({
          companyId: companyData.id,
          orderId: selectedTable.orderId,
          tableId: selectedTable.id,
        });
      }

      setSelectedTable(table);
    } else {
      setSelectedTable(table);
    }
  };

  return (
    <div className="bg-red-600 w-7">
      <LoadingOverlay visible={isLoading} />

      {tables?.map((table: Table) => (
        <div
          key={table.id}
          onClick={() => handleTableChange(table)}
          className={
            table?.id === selectedTable?.id ? "bg-green-500" : "bg-gray-200"
          }
        >
          <div>{table.name}</div>
          <div>{table.capacity}</div>
          <div>{table.orderId ? "🟢" : "🔴"}</div>
        </div>
      ))}
    </div>
  );
};

export default ServiceTables;
