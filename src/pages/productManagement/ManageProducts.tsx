import CategoryManagement from "./categories/CategoryManagement";
import PageHeader from "../../components/pageHeader/PageHeader";
import ProductManagement from "./products/ProductManagement";
import { ProductManagementProvider } from "./context/ProductManagementProvider";
import SearchField from "../../components/searchField/SearchField";
import { useState } from "react";

const ManageProducts = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  return (
    <>
      <PageHeader
        title="Products"
        subtitle="Manage your catetories and products"
      >
        <SearchField
          placeholder="Search categories or products..."
          setSearchTerm={setSearchTerm}
          searchTerm={searchTerm}
        />
      </PageHeader>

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
