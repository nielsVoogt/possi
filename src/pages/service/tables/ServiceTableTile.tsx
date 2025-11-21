import type { Table } from "../../../types/table";
import { createInitialOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useEffect } from "react";
import { useServiceStore } from "../store/serviceStore";

interface ServiceTableTileProps {
  table: Table;
}

const ServiceTableTile = ({ table }: ServiceTableTileProps) => {
  const { setSelectedTable } = useServiceStore();
  const { companyData } = useAuth();

  const handleTableSelect = async (table: Table) => {
    // Table has no active order, create one
    if (!table.orderId && companyData?.id && table.id) {
      await createInitialOrder({
        table: {
          id: table.id,
          name: table.name,
        },
        companyId: companyData.id,
      });
    }

    setSelectedTable(table);
  };

  return (
    <li
      className="w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10"
      onClick={() => handleTableSelect(table)}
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
