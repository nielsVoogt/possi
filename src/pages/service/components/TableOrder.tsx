import type { Table } from "../../../types/table";
import { useAuth } from "../../../context/useAuth";

const TableOrder = ({ selectedTable }: { selectedTable: Table | null }) => {
  const { companyData } = useAuth();

  if (!selectedTable || !companyData?.id) {
    return null;
  }

  return (
    <div>
      <h1>{selectedTable?.name}</h1>
      <br />
      <br />
      List of Categories
      <br />
      <br />
      List of Products
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

export default TableOrder;
