import { ALLERGENS } from "../../../constants/allergens";
import type { Allergen } from "../../../types/allergen";
import { Badge } from "@mantine/core";
import type { Product } from "../../../types/product";
import { createInitialOrder } from "../../../api/orders";
import { useAuth } from "../../../context/useAuth";
import { useCartStore } from "../store/cartStore";
import { useCategories } from "../../../hooks/useCategories";
import { useServiceStore } from "../store/serviceStore";

const ProductTile = ({ product }: { product: Product }) => {
  const { getActiveCategoryById } = useCategories();
  const { categoryId, selectedTable } = useServiceStore();
  const { companyData } = useAuth();
  const { addProductToCart } = useCartStore();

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

  if (!categoryId) {
    return null;
  }

  const activeCategory = getActiveCategoryById(categoryId);

  return (
    <li className="relative flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm pl-7 bg-white/5 border-white/10 min-h-40">
      <div
        className="absolute left-[7px] bottom-[7px] top-[7px] w-[6px] bg-black rounded-lg"
        style={{ backgroundColor: activeCategory?.color || "#000000" }}
      ></div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium">{product.name}</h3>
          <p className="mt-2 text-sm text-white/70">{product.description}</p>

          {product.allergens.length > 0 && (
            <ul className="my-2">
              {product.allergens.map((allergen: Allergen) => (
                <li key={allergen} className="inline-block mr-2 text-xs">
                  <Badge
                    variant="light"
                    color="rgba(255, 255, 255, 1)"
                    radius="sm"
                    classNames={{ label: "!capitalize font-medium" }}
                  >
                    {ALLERGENS[allergen as keyof typeof ALLERGENS]}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="shrink-0"></div>

        <button onClick={() => handleAddProduct(product)}>+</button>
      </div>
    </li>
  );
};

export default ProductTile;
