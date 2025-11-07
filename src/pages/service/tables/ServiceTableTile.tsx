import type { Table } from "../../../types/table";
import { useServiceStore } from "../store/serviceStore";

interface ServiceTableTileProps {
  table: Table;
}

const ServiceTableTile = ({ table }: ServiceTableTileProps) => {
  const { setSelectedTable } = useServiceStore();

  return (
    <li
      className="w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10"
      onClick={() => setSelectedTable(table)}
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
