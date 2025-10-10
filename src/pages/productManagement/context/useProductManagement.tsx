import { ProductManagementContext } from "./ProductManagementContext.tsx";
import { useContext } from "react";

export const useProductManagement = () => useContext(ProductManagementContext);
