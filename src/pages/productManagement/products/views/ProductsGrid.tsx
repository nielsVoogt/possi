import type { Product } from "../../../../types/product";
import ProductTile from "../components/ProductTile";
import useProductsByCategory from "../hooks/useProductsByCategory";

const ProductsGrid = () => {
  const { data: products, isLoading } = useProductsByCategory();

  const filteredProducts = products;

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4 p-6">
      {!!filteredProducts?.length &&
        filteredProducts.map((product: Product) => (
          <ProductTile key={product.id} product={product} />
        ))}
    </ul>
  );
};

export default ProductsGrid;
