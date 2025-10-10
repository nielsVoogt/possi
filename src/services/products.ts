import { collection, doc, serverTimestamp, setDoc } from "firebase/firestore";

import { db } from "../firebase";

async function addProduct({
  categoryId,
  name,
  companyId,
}: {
  categoryId: string;
  name: string;
  companyId: string;
}): Promise<string> {
  try {
    const productRef = doc(collection(db, "companies", companyId, "products"));

    await setDoc(productRef, {
      categoryId,
      name,
      createdAt: serverTimestamp(),
    });

    return productRef.id;
  } catch (error) {
    console.error("Error adding caetegory:", error);
    throw error;
  }
}

export { addProduct };
