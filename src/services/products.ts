import {
  collection,
  deleteDoc,
  doc,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";

interface AddAndUpdateProductParams {
  productId?: string;
  name: string;
  price: string;
  allergens: string[];
  description: string;
  categoryId: string;
  companyId: string;
  vatRate?: number;
}

async function addProduct({
  categoryId,
  name,
  price,
  allergens,
  companyId,
  description,
  vatRate,
}: AddAndUpdateProductParams): Promise<string> {
  try {
    const productRef = doc(collection(db, "companies", companyId, "products"));
    await setDoc(productRef, {
      categoryId,
      name,
      price,
      allergens,
      description,
      vatRate: Number(vatRate),
      createdAt: serverTimestamp(),
    });

    await updateDoc(doc(db, "companies", companyId, "categories", categoryId), {
      productCount: increment(1),
    });

    return productRef.id;
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
}

async function updateProduct({
  productId,
  name,
  price,
  allergens,
  companyId,
  description,
}: AddAndUpdateProductParams): Promise<void> {
  try {
    if (!productId) throw new Error("Product ID is required for update");

    const productRef = doc(db, "companies", companyId, "products", productId);
    await updateDoc(productRef, {
      name,
      price,
      allergens,
      description,
    });

    console.log(`Product ${name} added to company ${companyId}`);
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
}

async function deleteProduct({
  companyId,
  productId,
  categoryId,
}: {
  companyId: string;
  productId: string;
  categoryId: string;
}): Promise<void> {
  try {
    const productRef = doc(db, "companies", companyId, "products", productId);
    await deleteDoc(productRef);

    await updateDoc(doc(db, "companies", companyId, "categories", categoryId), {
      productCount: increment(-1), // seriously, firebase?
    });

    console.log(`Product removed`);
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
}

export { addProduct, updateProduct, deleteProduct };
