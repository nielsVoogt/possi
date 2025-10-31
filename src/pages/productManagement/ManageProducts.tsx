import Categories from "./categories/Categories";
import PageHeader from "../../components/pageHeader/PageHeader";
import { ProductManagementProvider } from "./context/ProductManagementProvider";
import Products from "./products/Products";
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
        <>
          <Categories />
          <Products />
        </>
      </ProductManagementProvider>
    </>
  );
};

export default ManageProducts;
