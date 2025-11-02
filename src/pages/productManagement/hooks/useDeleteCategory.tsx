import type { Category } from "../../../types/category";
import { deleteCategory } from "../../../api/category";
import { modals } from "@mantine/modals";
import { showNotification } from "@mantine/notifications";
import { useAuth } from "../../../context/useAuth";
import { useCategories } from "../../../hooks/useCategories";

const useDeleteCategory = () => {
  const { companyData } = useAuth();
  const { refetch: refetchCategories } = useCategories();

  const handleDeleteCategory = (category: Category) => {
    if (category.productCount > 0) {
      showNotification({
        title: "Error",
        message: `Category has products, cannot delete`,
        color: "red",
      });

      return;
    }

    modals.openConfirmModal({
      title: (
        <div className="text-lg font-semibold">
          Delete category {category.name}
        </div>
      ),
      children: (
        <div className="text-sm">
          Are you sure you want to delete this category? This action is
          irreversible.
        </div>
      ),
      padding: "lg",
      labels: { confirm: "Delete this category", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onConfirm: async () => {
        if (!companyData || !companyData.id || !category.id) return;

        await deleteCategory({
          companyId: companyData.id,
          categoryId: category.id,
        });

        refetchCategories();

        showNotification({
          title: "Success",
          message: `Category deleted`,
          color: "green",
        });
      },
    });
  };

  return { handleDeleteCategory };
};

export default useDeleteCategory;
