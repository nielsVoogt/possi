import { LoadingOverlay } from "@mantine/core";
import type { Product } from "../../../../types/product";
import { deleteProduct } from "../../../../api/products";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import useProductsByCategory from "../hooks/useProductsByCategory";
import { useCategories } from "../../../../hooks/useCategories";

const ProductList = ({
  onProductSelect,
}: {
  onProductSelect: (_: Product) => void;
}) => {
  const { data: products, isLoading } = useProductsByCategory();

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

      {products?.map((product: Product) => (
        <div key={product.id}>
          <div>{product.name}</div>
          <div>{JSON.stringify(product.allergens)}</div>
          <button onClick={handleOnEditClick(product)}>Edit</button>
          <DeleteProductButton product={product} />
        </div>
      ))}
    </div>
  );
};

const DeleteProductButton = ({ product }: { product: Product }) => {
  const { companyData } = useAuth();
  const { refetch: refetchProducts } = useProductsByCategory();
  const { refetch: refetchCategories } = useCategories(companyData?.id);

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
