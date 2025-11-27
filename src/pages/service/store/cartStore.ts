import type { Order, OrderLine } from "../../../types/order";

import type { MealCourse } from "../../../types/mealCourse";
import ORDER_STATUS from "../../../constants/orderStatus";
import type { Product } from "../../../types/product";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { groupBy } from "lodash-es";
import { v4 as uuidv4 } from "uuid";

interface CartState {
  order: Omit<Order, "createdAt" | "updatedAt">;
  setOrder: (order: Order) => void;
  addProductToCart: (
    product: Product,
    quantity: number,
    mealCourse?: MealCourse
  ) => void;
  removeProductFromCart: (orderLineId: string) => void;
  incrementProductQuantity: (
    orderLineId: string,
    mealCourse?: MealCourse
  ) => void;
  decrementProductQuantity: (
    orderLineId: string,
    mealCourse?: MealCourse
  ) => void;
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

      addProductToCart: (product, quantity, mealCourse) => {
        const { order, calculateTotals } = get();

        console.log("Adding product to cart:", product, quantity, mealCourse);

        if (
          order.orderLines.find(
            (line) =>
              line.product.id === product.id && line.mealCourse === mealCourse
          )
        ) {
          // If the product is already in the cart, and mealCourse matches, update the quantity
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
            mealCourse,
            // addedBy: {
            //   userId: user?.id || "",
            //   name: user?.name || "Guest",
            // },
            // readyForServing: false,
          };

          set({
            order: {
              ...order,
              orderLines: [...order.orderLines, newOrderLine],
            },
          });
        }

        calculateTotals();
      },

      removeProductFromCart: (orderLineId) => {
        const { order, calculateTotals } = get();

        set({
          order: {
            ...order,
            orderLines: order.orderLines.filter(
              (line) => line.id !== orderLineId
            ),
          },
        });
        calculateTotals();
      },

      incrementProductQuantity: (orderLineId, mealCourse) => {
        const { order, calculateTotals, addProductToCart } = get();

        const orderLine = order.orderLines.find(
          (line) => line.id === orderLineId
        );

        if (orderLine?.mealCourse !== mealCourse) {
          console.log("different meal course");
          addProductToCart(orderLine!.product, 1, mealCourse);
          return;
        }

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
        calculateTotals();
      },

      decrementProductQuantity: (orderLineId, mealCourse) => {
        const { order, calculateTotals, removeProductFromCart } = get();

        const orderLine = order.orderLines.find(
          (line) => line.id === orderLineId
        );

        if (
          orderLine &&
          orderLine.quantity === 1 &&
          orderLine.mealCourse !== mealCourse
        ) {
          removeProductFromCart(orderLineId);
        } else {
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
          calculateTotals();
        }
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
            status: ORDER_STATUS.OPEN,
            orderLines: [],
            subtotalAmount: 0,
            totalAmount: 0,
            vatAmount: 0,
            note: undefined,
          },
        }),
    }),
    { name: "CartStore" }
  )
);
