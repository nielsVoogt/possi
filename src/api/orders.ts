import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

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
    let activeOrderId;

    //  Create order if none exists
    if (!activeOrderId) {
      const orderRef = doc(collection(db, "companies", companyId, "orders"));
      await setDoc(orderRef, {
        table: {
          id: table.id,
          name: table.name,
        },
        status: "open",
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
    }
  } catch (error) {
    console.error("Error upserting order", error);
    throw new Error("Failed to upsert order");
  }
}

async function fetchOrders({
  companyId,
}: {
  companyId: string;
}): Promise<Order[]> {
  try {
    const orderRef = collection(db, "companies", companyId, "orders");
    const ordersSnap = await getDocs(orderRef);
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
  fetchOrders,
  fetchOrder,
  createInitialOrder,
  updateOrder,
  deleteOrder,
};
