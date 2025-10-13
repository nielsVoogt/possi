import { CategoriesAndProductsContext } from "./CategoriesAndProductsContext";
import { useContext } from "react";

export const useCategoriesAndProducts = () =>
  useContext(CategoriesAndProductsContext);
