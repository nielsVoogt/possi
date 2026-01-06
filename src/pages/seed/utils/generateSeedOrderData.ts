import ORDER_STATUS from "../../../constants/orderStatus";
import { Timestamp } from "firebase/firestore";
import { calculateTotals } from "../../../utils/calculateTotals";
import random from "lodash-es/random";
import sampleSize from "lodash-es/sampleSize";
import { orderLines } from "../data/orderLines";
import type { Order, OrderLine } from "../../../types/order";
import { tables } from "../data/tables";
import sample from "lodash-es/sample";

export function generateSeedOrder(date: Date): Order {
  const order = {
    table: {
      id: "",
      name: sample(tables)?.name || "Unknown Table",
    },
    orderLines: sampleSize(orderLines, random(14, 35)) as OrderLine[],
    status: ORDER_STATUS.CLOSED,
    createdAt: Timestamp.fromDate(date),
    updatedAt: Timestamp.fromDate(date),
  };

  const { subtotalAmount, totalAmount, vatAmount } = calculateTotals(order);

  const seedOrder = {
    ...order,
    subtotalAmount,
    totalAmount,
    vatAmount,
  };

  return seedOrder;
}

// Set da
// Create initial order
