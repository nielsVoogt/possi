import type { Product } from "../../../../types/product";

interface ProductsTableProps {
  filteredProducts: Product[];
}
const ProductsTable = ({ filteredProducts }: ProductsTableProps) => {
  console.log(filteredProducts);
  return <div>Products Table</div>;
};

export default ProductsTable;
