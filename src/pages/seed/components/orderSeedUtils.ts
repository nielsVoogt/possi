import ORDER_STATUS from "../../../constants/orderStatus";
import { Timestamp } from "firebase/firestore";
import { calculateTotals } from "../../../utils/calculateTotals";
import random from "lodash-es/random";
import sampleSize from "lodash-es/sampleSize";
import { orderLines } from "../data/orderLines";
import type { OrderLine } from "../../../types/order";
import { tables } from "../data/tables";
import sample from "lodash-es/sample";
import dayjs from "dayjs";

function generateSeedOrder(date: Date) {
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

function getDays() {
  const days = [];
  let current = dayjs("2025-01-01");

  while (current.year() === 2025) {
    if (current.day() !== 1) {
      days.push(current.toDate());
    }
    current = current.add(1, "day");
  }

  return days;
}

export { generateSeedOrder, getDays };
