import { LoadingOverlay } from "@mantine/core";
import type { Product } from "../../../../types/product";
import { deleteProduct } from "../../../../api/products";
import { formatPrice } from "../../../../utils/formatPrice";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import { useCategories } from "../../../../hooks/useCategories";
import { useProductManagement } from "../../context/useProductManagement";
import useProductsByCategory from "../hooks/useProductsByCategory";

const ProductList = ({
  onProductSelect,
}: {
  onProductSelect: (_: Product) => void;
}) => {
  const { data: products, isLoading } = useProductsByCategory();
  const { activeCategory } = useProductManagement();

  const handleOnEditClick =
    (product: Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onProductSelect(product);
    };

  return (
    <div className="relative">
      <h1>Products:</h1>

      <LoadingOverlay visible={isLoading} />

      {products?.length === 0 && <div>No Products found.</div>}

      <ul className="grid grid-cols-7 gap-4">
        {products?.map((product: Product) => (
          <li
            key={product.id}
            className={"bg-[#2d2d2d] p-5 rounded-lg border-l-[7px]"}
            style={{
              borderLeftColor: activeCategory?.color
                ? activeCategory.color
                : "#000000",
            }}
          >
            <div className="text-xl font-medium">{product.name}</div>
            <div>{formatPrice(product.price)}</div>
            <button onClick={handleOnEditClick(product)}>Edit</button>
            <DeleteProductButton product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
};

const DeleteProductButton = ({ product }: { product: Product }) => {
  const { companyData } = useAuth();
  const { refetch: refetchProducts } = useProductsByCategory();
  const { refetch: refetchCategories } = useCategories();

  const handleOnDeleteProductClick =
    (product: Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();

      modals.openConfirmModal({
        title: "Please confirm your action",
        children: (
          <>
            Are you sure you want to delete this product? This action is
            irreversible.
          </>
        ),
        labels: { confirm: "Confirm", cancel: "Cancel" },
        onConfirm: async () => {
          if (!companyData || !companyData.id || !product.id) return;

          const { id, categoryId } = product;
          await deleteProduct({
            companyId: companyData?.id,
            productId: id,
            categoryId,
          });

          refetchProducts();
          refetchCategories();

          showNotification({
            title: "Success",
            message: `Product deleted`,
            color: "green",
          });
        },
      });
    };
  return <button onClick={handleOnDeleteProductClick(product)}>Delete</button>;
};

export default ProductList;
