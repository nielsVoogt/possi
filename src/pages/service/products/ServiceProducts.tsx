import { AnimatePresence, motion } from "motion/react";

import type { Product } from "../../../types/product";
import { ScrollArea } from "@mantine/core";
import ServiceProductTile from "./ServiceProductTile";
import { useProducts } from "../hooks/useProducts";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = () => {
  const { filteredProducts, categoryId } = useServiceStore();
  const { loadingProducts } = useProducts(); // This is actually not that great, we force a trigger for fetching by calling this hook

  if (loadingProducts) {
    return <div>Loading products...</div>;
  }

  if (filteredProducts.length === 0) {
    return <div>Select a category to show products</div>;
  }

  return (
    <div className="relative flex-1">
      <ScrollArea
        className="absolute top-0 bottom-0 left-0 right-0"
        type="always"
        h="100%"
      >
        <div className="p-4">
          <AnimatePresence mode="wait">
            {filteredProducts?.length ? (
              <motion.ul
                key={categoryId || "no-category"}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-4"
              >
                {filteredProducts.map((product: Product) => (
                  <ServiceProductTile key={product.id} product={product} />
                ))}
              </motion.ul>
            ) : (
              <div>No products found</div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
};

export default ServiceProducts;
