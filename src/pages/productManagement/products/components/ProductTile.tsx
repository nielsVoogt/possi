import { Badge } from "@mantine/core";
import type { Product } from "../../../../types/product";
import TileButton from "../../../../components/buttons/TileButton";
import { formatPrice } from "../../../../utils/formatPrice";
import useDeleteProduct from "../../hooks/useDeleteProduct";
import { useProductManagementStore } from "../../store/productManagementStore";

const ProductTile = ({ product }: { product: Product }) => {
  const { setProductToBeEdited } = useProductManagementStore();
  const { handleDeleteProduct } = useDeleteProduct();

  return (
    <li className="flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium">{product.name}</h3>
          <p className="mt-2 text-sm text-white/70">{product.description}</p>

          {product.allergens.length > 0 && (
            <ul className="my-2">
              {product.allergens.map((allergen) => (
                <li key={allergen} className="inline-block mr-2 text-xs">
                  <Badge
                    variant="light"
                    color="rgba(255, 255, 255, 1)"
                    radius="sm"
                  >
                    {allergen}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="shrink-0"></div>
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-4">
          <TileButton
            variant="EDIT"
            onClick={() => {
              setProductToBeEdited(product);
            }}
            label="Edit"
          />
          <TileButton
            variant="DELETE"
            onClick={() => handleDeleteProduct(product)}
            label="Delete"
          />
        </div>
        <div>{formatPrice(product.price)}</div>
      </div>
    </li>
  );
};

export default ProductTile;
