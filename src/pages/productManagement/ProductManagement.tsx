import Categories from "./categories/Categories";
import { ProductManagementProvider } from "./context/ProductManagementProvider";
import Products from "./products/Products";

const ProductManagement = () => {
  return (
    <div className="page-container">
      <h2>Product management </h2>
      <ProductManagementProvider>
        <>
          <Categories />
          <Products />
        </>
      </ProductManagementProvider>
    </div>
  );
};

export default ProductManagement;
