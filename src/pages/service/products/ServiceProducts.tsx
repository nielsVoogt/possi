import { doc, serverTimestamp, updateDoc } from "firebase/firestore";

import type { Product } from "../../../types/product";
import { createInitialOrder } from "../../../api/orders";
import { db } from "../../../firebase";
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
    if (!selectedTable?.id || !companyData?.id) return;

    if (!selectedTable.orderId) {
      console.log("No active order for table, creating one...");

      // Creating the order
      const activeOrderId = await createInitialOrder({
        tableId: selectedTable.id,
        companyId: companyData.id,
      });

      const tableRef = doc(
        db,
        "companies",
        companyData.id,
        "tables",
        selectedTable.id
      );

      await updateDoc(tableRef, {
        updatedAt: serverTimestamp(),
        orderId: activeOrderId,
      });
    }

    addProductToCart(product, 1);
  };

  return (
    <div>
      {filteredProducts.map((product: Product) => (
        <div key={product.id} onClick={() => handleAddProduct(product)}>
          {product.name}
        </div>
      ))}
    </div>
  );
};

export default ServiceProducts;
