import { fireEvent, render, screen } from "@testing-library/react";

import { MantineProvider } from "@mantine/core";
import OrderLine from "./OrderLine";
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

describe("ServiceProductOrderLineControls component", () => {
  test("adds product when plus button clicked", async () => {
    render(
      <MantineProvider>
        <ServiceProductOrderLineControls product={product} />
      </MantineProvider>,
    );

    const plusButton = screen.getByTestId("plus-button");

    fireEvent.click(plusButton);

    // Should add a new order line with the product
    expect(useCartStore.getState().order.orderLines.length).toBe(1);
    expect(useCartStore.getState().order.orderLines[0].product).toEqual(
      product,
    );

    // Should display the correct quantity
    const quantityDisplay = screen.getByTestId("quantity-meter");
    expect(quantityDisplay.innerHTML).toBe("1");
  });

  test("Orderline should display the product name and quantity", async () => {
    render(
      <MantineProvider>
        <OrderLine
          orderLine={useCartStore.getState().order.orderLines[0]}
          onEditOrderLine={() => {}}
        />
      </MantineProvider>,
    );

    const orderLineProductName = screen.getByTestId("orderline-product-name");
    const orderLineQuantity = screen.getByTestId("orderline-quantity");

    expect(orderLineProductName.textContent).toBe("Hamburger");
    expect(orderLineQuantity.innerHTML).toBe("1");
  });

  test("removes product when minus button clicked", async () => {
    render(
      <MantineProvider>
        <ServiceProductOrderLineControls product={product} />
      </MantineProvider>,
    );

    const minusButton = screen.getByTestId("minus-button");
    fireEvent.click(minusButton);

    // Should remove the order line with the product
    expect(useCartStore.getState().order.orderLines.length).toBe(0);

    // Should display the correct quantity
    const quantityDisplay = screen.getByTestId("quantity-meter");
    expect(quantityDisplay.innerHTML).toBe("0");
  });
});
