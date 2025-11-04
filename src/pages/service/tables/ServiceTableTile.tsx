import { deleteOrder, updateOrder } from "../../../api/orders";

import type { Table } from "../../../types/table";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";

interface ServiceTableTileProps {
  table: Table;
}

const ServiceTableTile = ({ table }: ServiceTableTileProps) => {
  const { companyData } = useAuth();
  const { selectedTable, setSelectedTable } = useServiceStore();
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
    <li
      className="w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10"
      onClick={() => handleTableChange(table)}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-medium">{table.name}</h3>
          <p className="text-sm text-white/70">{table.capacity}</p>
        </div>
      </div>
      <div>{table.orderId && "🟢 Active order"}</div>
    </li>
  );
};

export default ServiceTableTile;
