import { LoadingOverlay } from "@mantine/core";
import type { Product } from "../../../../types/product";
import ProductTile from "./ProductTile";
import { matchSorter } from "match-sorter";
import { useMemo } from "react";
import useProductsByCategory from "../../hooks/useProductsByCategory";

interface ProductsProps {
  searchTerm: string;
}

const Products = ({ searchTerm }: ProductsProps) => {
  const { data: products, isLoading } = useProductsByCategory();

  const filteredProducts = useMemo(() => {
    return products && searchTerm
      ? matchSorter(products, searchTerm, { keys: ["name"] })
      : products || [];
  }, [products, searchTerm]);

  if (isLoading) return <LoadingOverlay />;

  return filteredProducts?.length ? (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4 ">
      {!!filteredProducts?.length &&
        filteredProducts.map((product: Product) => (
          <ProductTile key={product.id} product={product} />
        ))}
    </ul>
  ) : (
    <div>No products found</div>
  );
};

export default Products;
