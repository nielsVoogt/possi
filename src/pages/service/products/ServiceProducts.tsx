import type { Product } from "../../../types/product";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = () => {
  const filteredProducts = useServiceStore(
    ({ filteredProducts }) => filteredProducts
  );

  if (filteredProducts.length === 0) {
    return <div>Select a category to show products</div>;
  }

  return (
    <div>
      {filteredProducts.map((product: Product) => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
};

export default ServiceProducts;
