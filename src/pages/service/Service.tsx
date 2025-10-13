import AvailableTables from "./components/AvailableTables";
import Categories from "../productManagement/categories/Categories";
import { CategoriesAndProductsProvider } from "./context/CategoriesAndProductsProvider";
import type { Table } from "../../types/table";
import TableOrder from "./components/TableOrder";
import { useState } from "react";

const Service = () => {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  return (
    <div>
      <h1>Service Page</h1>
      <CategoriesAndProductsProvider>
        {!selectedTable ? (
          <AvailableTables
            selectedTable={selectedTable}
            setSelectedTable={setSelectedTable}
          />
        ) : (
          <TableOrder selectedTable={selectedTable} />
        )}
      </CategoriesAndProductsProvider>
    </div>
  );
};
export default Service;
