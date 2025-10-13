import type { Table } from "../../../types/table";
import { useAuth } from "../../../context/useAuth";
import { useCategoriesAndProducts } from "../context/useCategoriesAndProducts";

const TableOrder = ({ selectedTable }: { selectedTable: Table | null }) => {
  const { companyData } = useAuth();
  const { categories, products, setSelectedCategory } =
    useCategoriesAndProducts();

  if (!selectedTable || !companyData?.id) {
    return null;
  }

  return (
    <div>
      <h1>{selectedTable?.name}</h1>
      {categories && (
        <button onClick={() => setSelectedCategory(categories[0])}>
          Daaaaaaaaaaaaaaaaaaaaaaaa
        </button>
      )}
      <br />
      <br />
      List of Categories
      {JSON.stringify(categories)}
      <br />
      <br />
      List of Products
      {JSON.stringify(products)}
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

export default TableOrder;
