import type { Order, OrderLine } from "../types/order";
import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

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

async function upsertOrder({
  companyId,
  tableId,
  orderId,
  newLines,
}: {
  companyId: string;
  tableId: string;
  orderId?: string | null;
  newLines: OrderLine[];
}): Promise<string> {
  try {
    let activeOrderId = orderId;

    //  Create order if none exists
    if (!activeOrderId) {
      const orderRef = doc(collection(db, "companies", companyId, "orders"));
      await setDoc(orderRef, {
        tableId,
        status: "open",
        orderLines: [],
        totalAmount: 0,
        taxAmount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      // Link order to table
      await updateDoc(doc(db, "companies", companyId, "tables", tableId), {
        orderId: orderRef.id,
      });

      activeOrderId = orderRef.id;
    }

    // Append order lines to existing (or newly created) order
    const orderRef = doc(db, "companies", companyId, "orders", activeOrderId);
    await updateDoc(orderRef, {
      orderLines: arrayUnion(...newLines),
      updatedAt: serverTimestamp(),
    });

    return activeOrderId;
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

export { fetchOrders, fetchOrder, upsertOrder };
