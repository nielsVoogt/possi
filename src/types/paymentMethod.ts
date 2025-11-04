import type { PAYMENT_METHODS } from "../constants/paymentMethods";

export type PaymentMethod =
  (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS];
