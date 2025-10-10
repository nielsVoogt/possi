import { createContext, type Dispatch, type SetStateAction } from "react";

interface ProductManagementContextValue {
  activeCategoryId: string | null;
  setActiveCategoryId: Dispatch<SetStateAction<string | null>>;
}

export const ProductManagementContext =
  createContext<ProductManagementContextValue>({
    activeCategoryId: null,
    setActiveCategoryId: () => {},
  });
