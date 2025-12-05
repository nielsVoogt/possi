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

async function createCategory({
  category,
  companyId,
}: {
  category: Partial<Category>;
  companyId: string;
}): Promise<string> {
  try {
    const categoryRef = doc(
      collection(db, "companies", companyId, "categories")
    );

    await setDoc(categoryRef, {
      ...category,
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
  companyId,
  category,
  updateCategoryProductsVatRate,
}: {
  category: Partial<Category>;
  companyId: string;
  updateCategoryProductsVatRate?: boolean;
}): Promise<void> {
  try {
    const { id: categoryId } = category;

    if (!categoryId) {
      throw new Error("Category ID is required for update");
    }

    const categoryRef = doc(
      db,
      "companies",
      companyId,
      "categories",
      categoryId
    );

    await updateDoc(categoryRef, {
      ...category,
      updatedAt: serverTimestamp(),
    });

    if (updateCategoryProductsVatRate) {
      await updateCategoryProducts({
        companyId,
        categoryId,
        updateData: { vatRate: category.vatRate },
      });
    }

    console.log(`Category ${category.name} updated`);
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

export { createCategory, updateCategory, fetchCategories, deleteCategory };
