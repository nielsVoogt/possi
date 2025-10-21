import type { Product } from "../../../types/product";
import { createInitialOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = () => {
  const { companyData } = useAuth();
  const { filteredProducts, selectedTable } = useServiceStore();
  const { addProductToCart } = useCartStore();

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
    <div className="text-white">
      {filteredProducts.map((product: Product) => (
        <div key={product.id} onClick={() => handleAddProduct(product)}>
          {product.name}
        </div>
      ))}
    </div>
  );
};

export default ServiceProducts;
