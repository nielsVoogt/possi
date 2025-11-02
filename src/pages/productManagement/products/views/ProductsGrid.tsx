import type { Product } from "../../../../types/product";
import ProductTile from "../components/ProductTile";

interface ProductsGridProps {
  filteredProducts: Product[];
}

const ProductsGrid = ({ filteredProducts }: ProductsGridProps) => {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4 p-6 pt-0">
      {!!filteredProducts?.length &&
        filteredProducts.map((product: Product) => (
          <ProductTile key={product.id} product={product} />
        ))}
    </ul>
  );
};

export default ProductsGrid;
