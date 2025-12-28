import type { Order, OrderLine } from "../../../types/order";

import type { Employee } from "../../../types/employee";
import type { MealCourse } from "../../../types/mealCourse";
import ORDER_STATUS from "../../../constants/orderStatus";
import type { Product } from "../../../types/product";
import { calculateTotals as calculateOrderTotals } from "../../../utils/calculateTotals";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";

interface AddProductToCartParams {
  product: Product;
  quantity: number;
  mealCourse?: MealCourse;
  employee?: Employee;
}

interface CartState {
  order: Omit<Order, "createdAt" | "updatedAt">;
  setOrder: (order: Order) => void;
  addProductToCart: ({
    product,
    quantity,
    mealCourse,
    employee,
  }: AddProductToCartParams) => void;
  removeProductFromCart: (orderLineId: string) => void;
  incrementProductQuantity: (
    orderLineId: string,
    mealCourse?: MealCourse
  ) => void;
  decrementProductQuantity: (
    orderLineId: string,
    mealCourse?: MealCourse
  ) => void;
  updateOrderLine: (
    orderLineId: string,
    updatedFields: Partial<OrderLine>
  ) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

const initialOrder = {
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
};

export const useCartStore = create<CartState>()(
  devtools(
    (set, get) => ({
      order: initialOrder,

      setOrder: (order) => set({ order }),

      addProductToCart: ({ product, quantity, mealCourse, employee }) => {
        const { order, calculateTotals } = get();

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
            addedBy: {
              id: employee?.id ?? "", // why is this empty?
              name: employee?.name ?? "",
            },
            readyForServing: false,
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
          addProductToCart({
            product: orderLine!.product,
            quantity: 1,
            mealCourse,
          });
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

      updateOrderLine: (orderLineId, updatedFields) => {
        const { order } = get();

        console.log("Updating order line:", orderLineId, updatedFields);

        set({
          order: {
            ...order,
            orderLines: order.orderLines.map((line) =>
              line.id === orderLineId ? { ...line, ...updatedFields } : line
            ),
          },
        });

        console.log(
          "this one:",
          get().order.orderLines.filter((line) => line.id === orderLineId)
        );
      },

      calculateTotals: () => {
        const { order } = get();
        const { subtotalAmount, totalAmount, vatAmount } =
          calculateOrderTotals(order);

        set({
          order: {
            ...order,
            subtotalAmount,
            totalAmount,
            vatAmount,
          },
        });
      },

      clearCart: () => set({ order: initialOrder }),
    }),
    { name: "CartStore" }
  )
);
