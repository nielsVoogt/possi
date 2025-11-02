import type { Product } from "../../../types/product";
import { deleteProduct } from "../../../api/products";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useCategories } from "../../../hooks/useCategories";
import useProductsByCategory from "./useProductsByCategory";

// @TODO: WHY ARE WE USING THE SERVICE HOOK HERE???

const useDeleteProduct = () => {
  const { companyData } = useAuth();
  const { refetch: refetchProductsByCategory } = useProductsByCategory();
  const { refetch: refetchCategories } = useCategories();

  // @TODO: looks like doodoo atm, make it prettier later

  const handleDeleteProduct = (product: Product) => {
    modals.openConfirmModal({
      title: <div className="text-lg font-semibold">Delete {product.name}</div>,
      children: (
        <div className="text-sm">
          Are you sure you want to delete this product? This action is
          irreversible.
        </div>
      ),
      labels: { confirm: "Delete this product", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: async () => {
        if (!companyData || !companyData.id || !product.id) return;

        await deleteProduct({
          companyId: companyData?.id,
          productId: product.id,
          categoryId: product.categoryId,
        });

        refetchProductsByCategory();
        refetchCategories();
        showNotification({
          title: "Success",
          message: `Product deleted`,
          color: "green",
        });
      },
    });
  };

  return { handleDeleteProduct };
};

export default useDeleteProduct;
