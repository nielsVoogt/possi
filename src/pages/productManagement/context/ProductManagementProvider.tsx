import { useState, type ReactNode } from "react";
import { ProductManagementContext } from "./ProductManagementContext";

export const ProductManagementProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  console.log("activeCategoryId in provider", activeCategoryId);
  return (
    <ProductManagementContext.Provider
      value={{
        activeCategoryId,
        setActiveCategoryId,
      }}
    >
      {children}
    </ProductManagementContext.Provider>
  );
};
