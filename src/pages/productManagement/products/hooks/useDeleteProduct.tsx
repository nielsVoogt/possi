import type { Product } from "../../../../types/product";
import { deleteProduct } from "../../../../api/products";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../../context/useAuth";
import { useProducts } from "../../../service/hooks/useProducts";

const useDeleteProduct = () => {
  const { companyData } = useAuth();
  const { refetchProducts } = useProducts();

  // @TODO: looks like doodoo atm, make it prettier later

  const handleDeleteProduct = (product: Product) => {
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

        await deleteProduct({
          companyId: companyData?.id,
          productId: product.id,
          categoryId: product.categoryId,
        });

        refetchProducts();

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
