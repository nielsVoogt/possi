import { Badge } from "@mantine/core";
import { type Product } from "../../../../types/product";
import ContextActionButton from "../../../../components/buttons/ContextActionButton";
import { formatPrice } from "../../../../utils/formatPrice";
import useActiveCategory from "../../hooks/useActiveCategory";
import useDeleteProduct from "../../hooks/useDeleteProduct";
import { useProductManagementStore } from "../../store/productManagementStore";
import clsx from "clsx";
import { ALLERGENS } from "../../../../constants/allergens";

const ProductTile = ({ product }: { product: Product }) => {
  const { setProductToBeEdited } = useProductManagementStore();
  const { handleDeleteProduct } = useDeleteProduct();

  const { activeCategory } = useActiveCategory();

  return (
    <li
      className={clsx(
        "relative flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm pl-7 bg-white/5 border-white/10 min-h-40",
        !product.isOrderable && "[&>*]:opacity-20"
      )}
    >
      <div
        className="absolute left-[7px] bottom-[7px] top-[7px] w-1.5 bg-black rounded-lg"
        style={{ backgroundColor: activeCategory?.color || "#000000" }}
      ></div>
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
      </div>

      <div className="flex items-center justify-between mt-auto opacity-100!">
        <div className="flex items-center gap-4">
          <ContextActionButton
            variant="EDIT"
            onClick={() => {
              setProductToBeEdited(product);
            }}
            label="Edit"
          />
          <ContextActionButton
            variant="DELETE"
            onClick={() => handleDeleteProduct(product)}
            label="Delete"
          />
        </div>
        <div className="relative">
          {product.isOrderable ? (
            <>
              <div className="absolute right-0 text-[11px] text-right text-white/70 -top-4 text-nowrap">
                Exc. VAT
              </div>
              {formatPrice(product.price / 100)}
            </>
          ) : (
            <Badge color="red" variant="filled" radius={"sm"}>
              <div>Inactive</div>
            </Badge>
          )}
        </div>
      </div>
    </li>
  );
};

export default ProductTile;
