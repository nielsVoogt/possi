import { AnimatePresence, motion } from "motion/react";
import { LoadingOverlay, ScrollArea } from "@mantine/core";

import type { Product } from "../../../types/product";
import ServiceProductTile from "./ServiceProductTile";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = ({ loading }: { loading: boolean }) => {
  const { filteredProducts, categoryId } = useServiceStore();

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
        <LoadingOverlay visible={loading} />
        <div className="p-4">
          <AnimatePresence mode="wait">
            {filteredProducts?.length ? (
              <motion.ul
                className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4"
                key={categoryId || "no-category"}
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 40, opacity: 0 }}
                transition={{
                  duration: 0.2,
                  ease: "easeInOut",
                }}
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
