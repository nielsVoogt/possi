import type { ORDER_STATUS } from "../constants/orderStatus";

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
