import Categories from "./categories/Categories";
import { ProductManagementProvider } from "./context/ProductManagementProvider";
import Products from "./products/Products";

const ProductManagement = () => {
  return (
    <div className="">
      <h2>Product management </h2>
      <ProductManagementProvider>
        <div className="">
          <Categories />
          <Products />
        </div>
      </ProductManagementProvider>
    </div>
  );
};

export default ProductManagement;
