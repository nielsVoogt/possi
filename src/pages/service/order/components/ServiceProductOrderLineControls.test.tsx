import { fireEvent, render, screen } from "@testing-library/react";

import { MantineProvider } from "@mantine/core";
import type { Product } from "../../../../types/product";
import ServiceProductOrderLineControls from "./ServiceProductOrderLineControls";
import { useCartStore } from "../../store/cartStore";
import { vi } from "vitest";

const product: Product = {
  id: "1",
  name: "Hamburger",
  price: 5.99,
  categoryId: "1",
  allergens: [],
  description: "Delicious hamburger",
  isOrderable: true,
  vatRate: 21,
};

vi.mock("../../../../hooks/useCategories", () => ({
  useCategories: () => ({
    categories: [
      {
        id: "1",
        isDrinksCategory: false,
      },
    ],
    isLoading: false,
    refetch: vi.fn(),
    getActiveCategoryById: (id: string) => {
      if (id === "drinks") return { id: "drinks", isDrinksCategory: true };
      return { id: "1", isDrinksCategory: false };
    },
  }),
}));

test("adds product when plus button clicked", async () => {
  render(
    <MantineProvider>
      <ServiceProductOrderLineControls product={product} />
    </MantineProvider>,
  );

  const plusButton = screen.getAllByRole("button")[0];
  const state = useCartStore.getState();

  fireEvent.click(plusButton);
  expect(state.order.orderLines.length).toBe(1);
  expect(state.order.orderLines[0].product).toEqual(product);
});
