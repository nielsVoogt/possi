import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "../../../types/product";
import type { Category } from "../../../types/category";
import { useAuth } from "../../../context/useAuth";
import { fetchProducts } from "../../../services/products";
import { fetchCategories } from "../../../services/category";
import { LoadingOverlay } from "@mantine/core";
import { CategoriesAndProductsContext } from "./CategoriesAndProductsContext";

export const CategoriesAndProductsProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const { companyData } = useAuth();
  const [loading, setLoading] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [allProducts, setAllProducts] = useState<Product[] | null>(null);
  const [categories, setCategories] = useState<Category[] | null>(null);

  const products = useMemo(() => {
    if (!selectedCategory || !allProducts) return allProducts;
    return allProducts.filter(
      (product: Product) => product.categoryId === selectedCategory.id
    );
  }, [selectedCategory, allProducts]);

  console.log(
    "CategoriesAndProductsProvider rendered",
    allProducts,
    categories
  );

  const fetchProductsAndCategories = useCallback(async () => {
    if (!companyData?.id) return;

    setLoading(true);

    try {
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(companyData.id),
        fetchCategories(companyData.id),
      ]);
      setAllProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Error fetching products or categories:", error);
    } finally {
      setLoading(false);
    }
  }, [companyData?.id]);

  useEffect(() => {
    if (companyData?.id) {
      fetchProductsAndCategories();
    }
  }, [companyData?.id, fetchProductsAndCategories]);

  return (
    <CategoriesAndProductsContext.Provider
      value={{
        categories,
        selectedCategory,
        setSelectedCategory,
        products,
      }}
    >
      {loading ? <LoadingOverlay visible={true} /> : children}
    </CategoriesAndProductsContext.Provider>
  );
};
