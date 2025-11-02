import { LoadingOverlay } from "@mantine/core";
import ProductsGrid from "../views/ProductsGrid";
import ProductsTable from "../views/ProductsTable";
import { VIEW_PREFERENCES } from "../../../../types/preferences";
import { matchSorter } from "match-sorter";
import { readLocalStorageValue } from "@mantine/hooks";
import { useMemo } from "react";
import useProductsByCategory from "../../hooks/useProductsByCategory";

interface ProductsProps {
  searchTerm: string;
  localStorageKey: string;
}

const Products = ({ searchTerm, localStorageKey }: ProductsProps) => {
  const { data: products, isLoading } = useProductsByCategory();
  const preferredView =
    readLocalStorageValue({ key: localStorageKey }) ?? VIEW_PREFERENCES.GRID;

  const filteredProducts = useMemo(() => {
    return products && searchTerm
      ? matchSorter(products, searchTerm, { keys: ["name"] })
      : products || [];
  }, [products, searchTerm]);

  if (isLoading) return <LoadingOverlay />;

  if (preferredView === VIEW_PREFERENCES.GRID) {
    return <ProductsGrid filteredProducts={filteredProducts} />;
  }

  if (preferredView === VIEW_PREFERENCES.TABLE) {
    return <ProductsTable filteredProducts={filteredProducts} />;
  }
};

export default Products;
