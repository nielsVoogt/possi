import CategoryManagement from "./categories/CategoryManagement";
import PageHeader from "../../components/pageHeader/PageHeader";
import ProductManagement from "./products/ProductManagement";
import { ProductManagementProvider } from "./context/ProductManagementProvider";

const ManageProducts = () => {
  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Manage your catetories and products"
      />

      <ProductManagementProvider>
        <div className="grid grid-cols-[350px_1fr] flex-1 h-[calc(100vh-96px)]">
          <CategoryManagement />
          <ProductManagement />
        </div>
      </ProductManagementProvider>
    </>
  );
};

export default ManageProducts;
