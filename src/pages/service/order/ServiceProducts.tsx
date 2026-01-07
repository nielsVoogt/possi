import { AnimatePresence } from "motion/react";
import EmptyMessage from "../../../components/emptyMessage/EmptyMessage";
import type { Product } from "../../../types/product";
import ScrollableContainer from "../components/ScrollableContainer";
import ServiceProductTile from "./components/ServiceProductTile";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = ({ loading }: { loading: boolean }) => {
  const { filteredProducts } = useServiceStore();

  if (filteredProducts.length === 0) {
    return (
      <EmptyMessage
        heading="No category selected"
        subtitle="Select a category to show products"
        className="m-4"
      />
    );
  }

  return (
    <ScrollableContainer loading={loading}>
      <AnimatePresence mode="wait">
        {filteredProducts?.length ? (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
            {filteredProducts.map((product: Product) => (
              <ServiceProductTile key={product.id} product={product} />
            ))}
          </ul>
        ) : (
          <div>No products found</div>
        )}
      </AnimatePresence>
    </ScrollableContainer>
  );
};

export default ServiceProducts;
