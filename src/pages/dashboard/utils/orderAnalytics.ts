import type { Order } from "../../../types/order";

type ProductStats = {
  id: string;
  name: string;
  quantity: number;
  revenue: number;
};

export function getClosedOrders(orders: Order[]) {
  return orders.filter((o) => o.status === "CLOSED");
}

export function getTotalRevenue(orders: Order[]) {
  return getClosedOrders(orders).reduce((sum, o) => sum + o.totalAmount, 0);
}

export function getTotalVat(orders: Order[]) {
  return getClosedOrders(orders).reduce((sum, o) => sum + o.vatAmount, 0);
}

export function getProductStats(orders: Order[]) {
  const map = new Map<string, ProductStats>();

  for (const order of getClosedOrders(orders)) {
    for (const line of order.orderLines) {
      const productId = line.product.id;
      const productName = line.product.name;
      const price = Number(line.product.price);
      const revenue = price * line.quantity;

      if (productId && productName) {
        if (!map.has(productId)) {
          map.set(productId, {
            id: productId,
            name: productName,
            quantity: 0,
            revenue: 0,
          });
        }

        const stat = map.get(productId)!;
        stat.quantity += line.quantity;
        stat.revenue += revenue;
      }
    }
  }

  return Array.from(map.values());
}

export function getMostPopularDish(orders: Order[]) {
  const stats = getProductStats(orders);

  return stats.sort((a, b) => b.quantity - a.quantity)[0];
}

export function getMostProfitableDish(orders: Order[]) {
  const stats = getProductStats(orders);

  return stats.sort((a, b) => b.revenue - a.revenue)[0];
}

export function getSalesByMealCourse(orders: Order[]) {
  const result: Record<string, number> = {};

  for (const order of getClosedOrders(orders)) {
    for (const line of order.orderLines) {
      const mealCourse = line.mealCourse;
      const price = Number(line.product.price);
      const revenue = price * line.quantity;

      if (mealCourse) {
        result[mealCourse] = (result[mealCourse] || 0) + revenue;
      }
    }
  }

  return result;
}
