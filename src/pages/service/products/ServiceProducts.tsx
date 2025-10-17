import type { Product } from "../../../types/product";
import { upsertOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useServiceStore } from "../store/serviceStore";

const ServiceProducts = () => {
  const { companyData } = useAuth();
  const filteredProducts = useServiceStore(
    ({ filteredProducts }) => filteredProducts
  );
  const selectedTable = useServiceStore(({ selectedTable }) => selectedTable);

  if (filteredProducts.length === 0) {
    return <div>Select a category to show products</div>;
  }

  const handleAddProduct = async (product: Product) => {
    if (!selectedTable?.id || !companyData?.id) {
      return;
    }

    await upsertOrder({
      tableId: selectedTable.id,
      orderId: selectedTable.orderId || null,
      companyId: companyData.id,
      newLines: [
        {
          product: {
            ...product,
            omittedAllergens: [],
          },
          quantity: 1,
          lineTotal: product.price,
          lineTax: 0,
        },
      ],
    });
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
