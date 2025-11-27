import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";

import type { Product } from "../types/product";
import { db } from "../firebase";

async function fetchProductsByCategory(
  companyId: string,
  categoryId: string
): Promise<Product[]> {
  try {
    const productsRef = collection(db, "companies", companyId, "products");
    const q = query(
      productsRef,
      where("categoryId", "==", categoryId),
      orderBy("createdAt", "desc")
    );

    const productsSnap = await getDocs(q);

    const products = productsSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as unknown as Product[];
    return products;
  } catch (error) {
    console.error("Error fetching products by category:", error);
    throw error;
  }
}

async function fetchProducts(companyId: string): Promise<Product[]> {
  try {
    const productsRef = collection(db, "companies", companyId, "products");
    const productsSnap = await getDocs(productsRef);

    const products = productsSnap.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as Product)
    );
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}
interface AddAndUpdateProductParams {
  productId?: string;
  name: string;
  price: string;
  allergens: string[];
  description: string;
  categoryId: string;
  companyId: string;
  vatRate?: number;
  isOrderable: boolean;
}

async function addProduct({
  categoryId,
  name,
  price,
  allergens,
  companyId,
  description,
  vatRate,
  isOrderable,
}: AddAndUpdateProductParams): Promise<string> {
  try {
    const productRef = doc(collection(db, "companies", companyId, "products"));
    await setDoc(productRef, {
      categoryId,
      name,
      price,
      allergens,
      description,
      isOrderable,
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
  isOrderable,
}: AddAndUpdateProductParams): Promise<void> {
  try {
    if (!productId) throw new Error("Product ID is required for update");

    const productRef = doc(db, "companies", companyId, "products", productId);
    await updateDoc(productRef, {
      name,
      price,
      allergens,
      description,
      isOrderable,
      updatedAt: serverTimestamp(),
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

async function updateCategoryProducts({
  companyId,
  categoryId,
  updateData,
}: {
  companyId: string;
  categoryId: string;
  updateData: Partial<Product>;
}): Promise<void> {
  try {
    const productsRef = collection(db, "companies", companyId, "products");
    const q = query(productsRef, where("categoryId", "==", categoryId));

    const productsSnap = await getDocs(q);

    let batch = writeBatch(db);
    let count = 0;

    for (const doc of productsSnap.docs) {
      batch.update(doc.ref, updateData);
      count++;

      if (count === 500) {
        await batch.commit();
        batch = writeBatch(db);
        count = 0;
      }
    }

    if (count > 0) {
      await batch.commit();
    }

    console.log("Batch update completed.");
  } catch (error) {
    console.error("Error updating products' VAT rate:", error);
    throw error;
  }
}

export {
  addProduct,
  updateProduct,
  deleteProduct,
  fetchProducts,
  fetchProductsByCategory,
  updateCategoryProducts,
};
