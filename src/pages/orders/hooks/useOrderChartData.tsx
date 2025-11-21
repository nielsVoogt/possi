import type { Order } from "../../../types/order";
import { firebasTimeStampToDate } from "../../../utils/firebaseTimeStampToDate";

const useOrderChartData = (orders: Order[]) => {
  const groupedByMonth = Array(12).fill(0);

  for (const order of orders) {
    const date = firebasTimeStampToDate(order.createdAt);
    const monthIndex = date.getMonth();
    groupedByMonth[monthIndex] += order.totalAmount;
  }

  const chartData = groupedByMonth.map((totalAmount, index) => ({
    month: monthNames[index],
    totalAmount,
  }));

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
