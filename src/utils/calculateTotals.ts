import type { Order, OrderLine } from "../types/order";

import { groupBy } from "lodash-es";

export function calculateTotals(order: Partial<Order>) {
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

  return {
    subtotalAmount,
    vatAmount,
    totalAmount,
  };
}
