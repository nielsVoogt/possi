import type { Product } from "../../../../types/product";
import TileButton from "../../../../components/buttons/TileButton";
import useDeleteProduct from "../hooks/useDeleteProduct";
import { useProductManagement } from "../../context/useProductManagement";

const ProductTile = ({ product }: { product: Product }) => {
  const { setProductToBeEdited } = useProductManagement();
  const { handleDeleteProduct } = useDeleteProduct();

  return (
    <li className="w-full p-4 leading-snug transition-colors border rounded-sm bg-white/5 border-white/10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-medium ">{product.name}</h3>
          <p className="text-sm text-white/70">{product.description}</p>
        </div>
        <div className="shrink-0"></div>
      </div>

      <div className="flex items-center justify-between">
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
        <div>{product.price}</div>
      </div>
    </li>
  );
};

export default ProductTile;
