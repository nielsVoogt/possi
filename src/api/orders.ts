import {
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
} from "firebase/firestore";

import ORDER_STATUS from "../constants/orderStatus";
import type { Order } from "../types/order";
import dayjs from "dayjs";
import { db } from "../firebase";

// @TODO: pass year as param
async function fetchOrder({
  companyId,
  orderId,
}: {
  companyId: string;
  orderId: string;
}): Promise<Order> {
  try {
    // const orderRef = doc(db, "companies", companyId, "orders", orderId);
    const orderRef = doc(db, "orders", companyId, "2025", orderId);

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
    const orderYear = dayjs(order.createdAt!.seconds * 1000)
      .year()
      .toString();

    const orderRef = doc(db, "orders", companyId, orderYear, orderId);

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

    const orderYear = dayjs(order.createdAt!.seconds * 1000)
      .year()
      .toString();
    const orderRef = doc(db, "orders", companyId, orderYear, orderId);
    const tableRef = doc(db, "companies", companyId, "tables", tableId);

    await updateDoc(tableRef, {
      orderId: null,
    });

    await updateDoc(orderRef, {
      ...order,
      status: ORDER_STATUS.CLOSED,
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
    const currentYear = dayjs().year().toString();
    const orderRef = doc(collection(db, "orders", companyId, currentYear));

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

// @TODO: Paginate and pass year as param
async function fetchOrders({
  companyId,
}: {
  companyId: string;
}): Promise<Order[]> {
  try {
    const currentYear = dayjs().year().toString();
    const ordersRef = collection(db, "orders", companyId, currentYear);

    const q = query(ordersRef, orderBy("createdAt", "desc"));

    const ordersSnap = await getDocs(q);
    const orders = ordersSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Order[];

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
    const currentYear = dayjs().year().toString(); // This would only fail if somone created a order in a different year and tried to delete it now, which is highly unlikely

    const orderRef = doc(db, "orders", companyId, currentYear, orderId);
    const tableRef = doc(db, "companies", companyId, "tables", tableId);

    await deleteDoc(orderRef);

    await updateDoc(tableRef, { orderId: null });
  } catch (error) {
    console.error("Error deleting order:", error);
    throw new Error("Failed to delete order");
  }
}

export {
  fetchOrders,
  fetchOrder,
  createInitialOrder,
  updateOrder,
  deleteOrder,
  closeOrder,
};
