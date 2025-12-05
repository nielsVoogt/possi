import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";

import ORDER_STATUS from "../constants/orderStatus";
import type { Order } from "../types/order";
import { db } from "../firebase";

async function fetchOrder({
  companyId,
  orderId,
}: {
  companyId: string;
  orderId: string;
}): Promise<Order> {
  try {
    const orderRef = doc(db, "companies", companyId, "orders", orderId);
    const orderSnap = await getDoc(orderRef);
    if (orderSnap.exists()) {
      return { id: orderSnap.id, ...orderSnap.data() } as Order;
    } else {
      throw new Error("Order not found");
    }
  } catch (error) {
    console.error("Error fetching order:", error);
    throw new Error("Failed to fetch order");
  }
}

async function updateOrder({
  companyId,
  orderId,
  order,
}: {
  companyId: string;
  orderId: string;
  order: Partial<Order>;
}): Promise<void> {
  try {
    const orderRef = doc(db, "companies", companyId, "orders", orderId);

    await updateDoc(orderRef, {
      ...order,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating order:", error);
    throw new Error("Failed to update order");
  }
}

async function closeOrder({
  companyId,
  order,
}: {
  companyId: string;
  order: Partial<Order>;
}): Promise<void> {
  try {
    if (!order.id || !order.table) {
      throw new Error(
        "Order tableId ID and Order are required to close the order"
      );
    }

    const tableId = order.table.id;
    const orderId = order.id;

    const orderRef = doc(db, "companies", companyId, "orders", orderId);
    const tableRef = doc(db, "companies", companyId, "tables", tableId);

    await updateDoc(tableRef, {
      orderId: null,
    });

    await updateDoc(orderRef, {
      ...order,
      orderStatus: ORDER_STATUS.CLOSED,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error closing order:", error);
    throw new Error("Failed to close order");
  }
}

async function createInitialOrder({
  companyId,
  table,
}: {
  companyId: string;
  table: {
    id: string;
    name: string;
  };
}): Promise<void> {
  try {
    //  Create order if none exists
    const orderRef = doc(collection(db, "companies", companyId, "orders"));
    await setDoc(orderRef, {
      table: {
        id: table.id,
        name: table.name,
      },
      status: ORDER_STATUS.OPEN,
      orderLines: [],
      subtotalAmount: 0,
      totalAmount: 0,
      vatAmount: 0,
      createdAt: serverTimestamp(),
    });

    // Link order to table
    await updateDoc(doc(db, "companies", companyId, "tables", table.id!), {
      orderId: orderRef.id,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error creating initial order", error);
    throw new Error("Failed to create initial order");
  }
}

async function fetchOrdersByYear({
  companyId,
  year,
}: {
  companyId: string;
  year: string;
}): Promise<Order[]> {
  try {
    const start = Timestamp.fromDate(new Date(Number(year), 0, 1));
    const end = Timestamp.fromDate(new Date(Number(year) + 1, 0, 1));

    const q = query(
      collection(db, "companies", companyId, "orders"),
      where("createdAt", ">=", start),
      where("createdAt", "<", end),
      where("totalAmount", ">", 0),
      orderBy("createdAt", "asc")
    );

    const ordersSnap = await getDocs(q);
    const orders = ordersSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Order[];

    console.log(orders);
    return orders;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw new Error("Failed to fetch orders");
  }
}

async function deleteOrder({
  companyId,
  orderId,
  tableId,
}: {
  companyId: string;
  orderId: string;
  tableId: string;
}): Promise<void> {
  try {
    const orderRef = doc(db, "companies", companyId, "orders", orderId);
    const tableRef = doc(db, "companies", companyId, "tables", tableId);

    await deleteDoc(orderRef);

    await updateDoc(tableRef, {
      orderId: null,
    });
  } catch (error) {
    console.error("Error deleting order:", error);
    throw new Error("Failed to delete order");
  }
}

export {
  fetchOrdersByYear,
  fetchOrder,
  createInitialOrder,
  updateOrder,
  deleteOrder,
  closeOrder,
};
