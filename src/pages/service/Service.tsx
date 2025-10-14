import AvailableTables from "./components/AvailableTables";
import type { Table } from "../../types/table";
import TableOrder from "./components/TableOrder";
import { useAuth } from "../../context/useAuth";
import { useProducts } from "../../hooks/useProducts";
import { useState } from "react";

const Service = () => {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const { companyData } = useAuth();
  const { data: products } = useProducts(companyData?.id);

  console.log("Products in Service page:", products);

  return (
    <div>
      <h1>Service Page</h1>
      {!selectedTable ? (
        <AvailableTables
          selectedTable={selectedTable}
          setSelectedTable={setSelectedTable}
        />
      ) : (
        <TableOrder selectedTable={selectedTable} />
      )}
    </div>
  );
};
export default Service;
