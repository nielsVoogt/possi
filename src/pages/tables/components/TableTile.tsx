import ContextActionButton from "../../../components/buttons/ContextActionButton";
import type { Table } from "../../../types/table";
import useDeleteTable from "../hooks/useDeleteTable";

interface TableTileProps {
  table: Table;
  onEditClick: (table: Table) => void;
}

const TableTile = ({ table, onEditClick }: TableTileProps) => {
  const { handleDeleteTable } = useDeleteTable();

  return (
    <li className="w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium ">{table.name}</h3>
          <p className="text-sm text-white/70">
            {table.location} - Seats {table.capacity}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ContextActionButton
          variant="EDIT"
          onClick={() => onEditClick(table)}
          label="Edit"
        />
        <ContextActionButton
          variant="DELETE"
          label="Delete"
          onClick={() => handleDeleteTable(table)}
        />
      </div>
    </li>
  );
};

export default TableTile;
