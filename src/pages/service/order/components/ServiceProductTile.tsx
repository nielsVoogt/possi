import { ALLERGENS } from "../../../../constants/allergens";
import type { Allergen } from "../../../../types/allergen";
import { Badge } from "@mantine/core";
import type { Product } from "../../../../types/product";
import ServiceProductOrderLineControls from "./ServiceProductOrderLineControls";
import { useCategories } from "../../../../hooks/useCategories";
import { useServiceStore } from "../../store/serviceStore";

const ProductTile = ({ product }: { product: Product }) => {
  const { getActiveCategoryById } = useCategories();
  const { categoryId } = useServiceStore();

  if (!categoryId) {
    return null;
  }

  const activeCategory = getActiveCategoryById(categoryId);

  return (
    <li className="relative flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm pl-7 bg-white/5 border-white/10 min-h-40">
      <div
        className="absolute left-[7px] bottom-[7px] top-[7px] w-1.5 bg-black rounded-lg"
        style={{ backgroundColor: activeCategory?.color || "#000000" }}
      ></div>
      <div className="mb-4">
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
      <div className="mt-auto">
        <ServiceProductOrderLineControls product={product} />
      </div>
    </li>
  );
};

export default ProductTile;
