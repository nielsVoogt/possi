import { DataTable, type DataTableColumn } from "mantine-datatable";
import type { Product } from "../../../../types/product";
import { useProductManagementStore } from "../../store/productManagementStore";

interface ProductsTableProps {
  filteredProducts: Product[];
}
const ProductsTable = ({ filteredProducts }: ProductsTableProps) => {
  const { setProductToBeEdited } = useProductManagementStore();

  const columns: DataTableColumn<Product>[] = [
    { accessor: "id", hidden: true },
    {
      accessor: "name",
      title: "Name",
      width: "30%",
      render: (product) => (
        <>
          <div>{product.name}</div>
          <div className="text-xs text-muted">{product.description}</div>
        </>
      ),
    },
    {
      accessor: "allergens",
      title: "Allergens",
      render: (product) => (
        <>
          <span>
            {product.allergens.map((allergen) => allergen).join(", ")}
          </span>
        </>
      ),
    },
    {
      accessor: "price",
      title: "Price",
      render: (product) => <>€ {product.price}</>,
    },
  ];

  return (
    <>
      {/* @TODO: SORTING FOR TABLES. MAYBE MAKE A GENERIC TABLE COMPONENT LATER */}
      <DataTable
        onRowClick={({ record }) => setProductToBeEdited(record as Product)}
        records={filteredProducts || []}
        columns={columns}
        borderRadius="md"
        withTableBorder
        highlightOnHover
        striped
      />
    </>
  );
};

export default ProductsTable;
