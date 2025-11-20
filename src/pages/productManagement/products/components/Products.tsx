import { AnimatePresence, motion } from "motion/react";

import EmptyMessage from "../../../../components/emptyMessage/EmptyMessage";
import { LoadingOverlay } from "@mantine/core";
import type { Product } from "../../../../types/product";
import ProductTile from "./ProductTile";
import { matchSorter } from "match-sorter";
import useActiveCategory from "../../hooks/useActiveCategory";
import { useMemo } from "react";
import useProductsByCategory from "../../hooks/useProductsByCategory";

interface ProductsProps {
  searchTerm: string;
}

const Products = ({ searchTerm }: ProductsProps) => {
  const { data: products, isLoading } = useProductsByCategory();
  const { activeCategory } = useActiveCategory();

  const filteredProducts = useMemo(() => {
    return products && searchTerm
      ? matchSorter(products, searchTerm, { keys: ["name"] })
      : products || [];
  }, [products, searchTerm]);

  if (isLoading) return <LoadingOverlay />;

  if (activeCategory === null) {
    return (
      <EmptyMessage
        heading={"No category selected"}
        subtitle={
          "Please select a category from the sidebar to view its products"
        }
      />
    );
  }

  if (filteredProducts?.length === 0) {
    return (
      <EmptyMessage
        heading={
          searchTerm
            ? "No products found for this search term"
            : "No products yet"
        }
        subtitle={
          searchTerm
            ? "Try adjusting your search..."
            : "Add products to get started"
        }
      />
    );
  }

  return (
    <AnimatePresence mode="wait">
      {filteredProducts?.length && (
        <motion.ul
          key={activeCategory?.id || "no-category"}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 20, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4"
        >
          {!!filteredProducts?.length &&
            filteredProducts.map((product: Product) => (
              <ProductTile key={product.id} product={product} />
            ))}
        </motion.ul>
      )}
    </AnimatePresence>
  );
};

export default Products;
