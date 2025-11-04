import type { Product } from "../../../types/product";
import { ScrollArea } from "@mantine/core";
import { createInitialOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useProducts } from "../hooks/useProducts";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = () => {
  const { companyData } = useAuth();
  const { filteredProducts, selectedTable } = useServiceStore();
  const { loadingProducts } = useProducts();
  const { addProductToCart } = useCartStore();

  if (loadingProducts) {
    return <div>Loading products...</div>;
  }

  if (filteredProducts.length === 0) {
    return <div>Select a category to show products</div>;
  }

  const handleAddProduct = async (product: Product) => {
    if (!selectedTable?.id || !companyData?.id || !selectedTable.name) return;

    if (!selectedTable.orderId) {
      console.log("No active order for table, creating one...");

      // Creating the order
      await createInitialOrder({
        table: {
          id: selectedTable.id,
          name: selectedTable.name,
        },
        companyId: companyData.id,
      });
    }

    addProductToCart(product, 1);
  };

  return (
    <div className="relative flex-1">
      <ScrollArea
        className="absolute top-0 bottom-0 left-0 right-0"
        type="always"
        h="100%"
      >
        <div className="text-white">
          {filteredProducts.map((product: Product) => (
            <div key={product.id} onClick={() => handleAddProduct(product)}>
              {product.name}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default ServiceProducts;
