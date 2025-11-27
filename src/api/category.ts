import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import type { Category } from "../types/category";
import { db } from "../firebase";
import { updateCategoryProducts } from "./products";

async function fetchCategories(companyId: string): Promise<Category[]> {
  try {
    const categoriesRef = collection(db, "companies", companyId, "categories");
    const q = query(categoriesRef, orderBy("createdAt", "desc"));
    const categoriesSnap = await getDocs(q);
    const categories = categoriesSnap.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as Category)
    );
    return categories;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

async function addCategory({
  vatRate,
  name,
  color,
  companyId,
  isDrinksCategory,
}: {
  vatRate: string;
  name: string;
  color: string;
  companyId: string;
  isDrinksCategory?: boolean;
}): Promise<string> {
  try {
    const categoryRef = doc(
      collection(db, "companies", companyId, "categories")
    );

    await setDoc(categoryRef, {
      vatRate: Number(vatRate),
      name,
      color,
      isDrinksCategory,
      createdAt: serverTimestamp(),
      productCount: 0,
    });

    return categoryRef.id;
  } catch (error) {
    console.error("Error adding caetegory:", error);
    throw error;
  }
}

async function updateCategory({
  vatRate,
  categoryId,
  name,
  color,
  companyId,
  isDrinksCategory,
  updateCategoryProductsVatRate,
}: {
  vatRate: string;
  categoryId: string;
  name: string;
  color: string;
  companyId: string;
  isDrinksCategory?: boolean;
  updateCategoryProductsVatRate?: boolean;
}): Promise<void> {
  try {
    const categoryRef = doc(
      db,
      "companies",
      companyId,
      "categories",
      categoryId
    );

    await updateDoc(categoryRef, {
      vatRate: Number(vatRate),
      name,
      color,
      isDrinksCategory,
      updatedAt: serverTimestamp(),
    });

    if (updateCategoryProductsVatRate) {
      await updateCategoryProducts({
        companyId,
        categoryId,
        updateData: { vatRate: Number(vatRate) },
      });
    }

    console.log(`Category ${name} added to company ${companyId}`);
  } catch (error) {
    console.error("Error updating category:", error);
    throw error;
  }
}

async function deleteCategory({
  companyId,
  categoryId,
}: {
  companyId: string;
  categoryId: string;
}): Promise<void> {
  try {
    const categoryRef = doc(
      db,
      "companies",
      companyId,
      "categories",
      categoryId
    );
    await deleteDoc(categoryRef);
    console.log(`Category removed`);
  } catch (error) {
    console.error("Error deleting category:", error);
    throw error;
  }
}

export { addCategory, updateCategory, fetchCategories, deleteCategory };
