import type { Order } from "../../../types/order";
import { firebasTimeStampToDate } from "../../../utils/firebaseTimeStampToDate";

const useOrderChartData = (orders: Order[]) => {
  // year -> month -> totalAmount
  const grouped: Record<string, number[]> = {};

  for (const order of orders) {
    const date = firebasTimeStampToDate(order.createdAt);
    const year = date.getFullYear().toString();
    const monthIndex = date.getMonth();

    if (!grouped[year]) {
      // prefill all 12 months with 0
      grouped[year] = Array(12).fill(0);
    }

    grouped[year][monthIndex] += order.totalAmount;
  }

  // Flatten to chart format
  const chartData: { year: string; month: string; totalAmount: number }[] = [];

  for (const year in grouped) {
    grouped[year].forEach((amount, i) => {
      chartData.push({
        year,
        month: monthNames[i],
        totalAmount: amount,
      });
    });
  }

  return { chartData };
};

export default useOrderChartData;

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
