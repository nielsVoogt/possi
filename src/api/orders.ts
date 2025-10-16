import { collection, doc, getDoc, getDocs } from "firebase/firestore";

import { db } from "../firebase";

async function fetchOrder({
  companyId,
  orderId,
}: {
  companyId: string;
  orderId: string;
}): Promise<any> {
  try {
    const orderRef = doc(db, "orders", companyId, orderId);
    const orderSnap = await getDoc(orderRef);
    if (orderSnap.exists()) {
      return orderSnap.data();
    } else {
      throw new Error("Order document not found");
    }
  } catch (error) {
    console.error("Error fetching order:", error);
    throw new Error("Failed to fetch order");
  }
}

async function fetchOrders({
  companyId,
}: {
  companyId: string;
}): Promise<any[]> {
  const orderRef = collection(db, "companies", companyId, "orders");
  const ordersSnap = await getDocs(orderRef);
  const orders = ordersSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  return orders;
}

export { fetchOrders, fetchOrder };
