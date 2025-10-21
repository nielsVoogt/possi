import type { Order, OrderLine } from "../../../types/order";

import type { Product } from "../../../types/product";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { groupBy } from "lodash-es";
import { v4 as uuidv4 } from "uuid";

interface CartState {
  order: Order;
  setOrder: (order: Order) => void;
  addProductToCart: (product: Product, quantity: number) => void;
  removeProductFromCart: (orderLineId: string) => void;
  incrementProductQuantity: (orderLineId: string) => void;
  decrementProductQuantity: (orderLineId: string) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

export const useCartStore = create<CartState>()(
  devtools(
    (set, get) => ({
      order: {
        id: "",
        table: {
          id: "",
          name: "",
        },
        status: null,
        orderLines: [],
        subtotalAmount: 0,
        totalAmount: 0,
        vatAmount: 0,
        paymentMethod: undefined,
        note: undefined,
      },

      setOrder: (order) => set({ order }),

      addProductToCart: (product, quantity) => {
        const { order } = get();

        if (order.orderLines.find((line) => line.product.id === product.id)) {
          // If the product is already in the cart, update the quantity
          set({
            order: {
              ...order,
              orderLines: order.orderLines.map((line) =>
                line.product.id === product.id
                  ? { ...line, quantity: line.quantity + quantity }
                  : line
              ),
            },
          });
        } else {
          const newOrderLine: OrderLine = {
            id: uuidv4(),
            product,
            quantity,
          };

          set({
            order: {
              ...order,
              orderLines: [...order.orderLines, newOrderLine],
            },
          });
        }

        get().calculateTotals();
      },

      removeProductFromCart: (orderLineId) => {
        const { order } = get();
        set({
          order: {
            ...order,
            orderLines: order.orderLines.filter(
              (line) => line.id !== orderLineId
            ),
          },
        });
        get().calculateTotals();
      },

      incrementProductQuantity: (orderLineId) => {
        const { order } = get();
        set({
          order: {
            ...order,
            orderLines: order.orderLines.map((line) =>
              line.id === orderLineId
                ? { ...line, quantity: line.quantity + 1 }
                : line
            ),
          },
        });
        get().calculateTotals();
      },

      decrementProductQuantity: (orderLineId) => {
        const { order } = get();
        set({
          order: {
            ...order,
            orderLines: order.orderLines.map((line) =>
              line.id === orderLineId && line.quantity > 1
                ? { ...line, quantity: line.quantity - 1 }
                : line
            ),
          },
        });
        get().calculateTotals();
      },

      calculateTotals: () => {
        const { order } = get();
        const groupedByVatRate = groupBy(
          order.orderLines,
          (line: OrderLine) => line.product.vatRate
        );

        let subtotalAmount = 0;
        let vatAmount = 0;

        for (const [vatRate, items] of Object.entries(groupedByVatRate)) {
          const vat = Number(vatRate);

          for (const item of items) {
            const price = Number(item.product.price);
            const quantity = item.quantity;

            const lineTotalExcl = price * quantity;
            const lineVat = lineTotalExcl * (vat / 100);

            subtotalAmount += lineTotalExcl;
            vatAmount += lineVat;
          }
        }

        const totalAmount = subtotalAmount + vatAmount;

        set({
          order: {
            ...order,
            subtotalAmount,
            totalAmount,
            vatAmount,
          },
        });
      },

      clearCart: () =>
        set({
          order: {
            id: "",
            table: {
              id: "",
              name: "",
            },
            status: null,
            orderLines: [],
            subtotalAmount: 0,
            totalAmount: 0,
            vatAmount: 0,
            paymentMethod: undefined,
            note: undefined,
          },
        }),
    }),
    { name: "CartStore" }
  )
);
