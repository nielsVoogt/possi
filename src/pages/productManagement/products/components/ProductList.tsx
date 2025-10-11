import { LoadingOverlay } from "@mantine/core";
import type { Product } from "../../../../types/product";
import { deleteProduct } from "../../../../services/products";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import useProducts from "../hooks/useProducts";

const ProductList = ({
  onProductSelect,
}: {
  onProductSelect: (_: Product) => void;
}) => {
  const { products, loading } = useProducts();
  const { companyData } = useAuth();

  const handleOnEditClick =
    (product: Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onProductSelect(product);
    };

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
        onCancel: () => console.log("Cancel"),
        onConfirm: async () => {
          if (!companyData || !companyData.id || !product.id) return;

          const { id, categoryId } = product;
          await deleteProduct({
            companyId: companyData?.id,
            productId: id,
            categoryId,
          });
          showNotification({
            title: "Success",
            message: `Product deleted`,
            color: "green",
          });
        },
      });
    };

  return (
    <div className="relative">
      <h1>Products:</h1>

      <LoadingOverlay visible={loading} />

      {products.length === 0 && <div>No Products found.</div>}

      {products?.map((product: Product) => (
        <div key={product.id}>
          <div>{product.name}</div>
          <div>{JSON.stringify(product.allergens)}</div>
          <button onClick={handleOnEditClick(product)}>Edit</button>
          <button onClick={handleOnDeleteProductClick(product)}>Delete?</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
