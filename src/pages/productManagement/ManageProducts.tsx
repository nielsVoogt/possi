import CategoryManagement from "./categories/CategoryManagement";
import PageHeader from "../../components/pageHeader/PageHeader";
import ProductManagement from "./products/ProductManagement";

const ManageProducts = () => {
  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Manage your catetories and products"
      />

      <div className="grid grid-cols-[350px_1fr] flex-1 h-[calc(100vh-96px)]">
        <CategoryManagement />
        <ProductManagement />
      </div>
    </>
  );
};

export default ManageProducts;
