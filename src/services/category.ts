import { collection, doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

import { db } from "../firebase";

async function addCategory({
  vatRate,
  name,
  color,
  companyId 
}: {
  vatRate: string
  name: string;
  color: string;
  companyId: string;
}): Promise<void> {
  try {
    const categoryRef = doc(
      collection(db, "companies", companyId, "categories")
    );

    await setDoc(categoryRef, {
      vatRate: Number(vatRate),
      name,
      color,
      createdAt: serverTimestamp(),
    });

    console.log(
      `Category ${name} added to company ${companyId}`
    );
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
  companyId 
}: {
  vatRate: string
  categoryId: string
  name: string;
  color: string;
  companyId: string;
}): Promise<void> {
  try {
    const categoryRef = doc(db, "companies", companyId, "categories", categoryId)

    await updateDoc(categoryRef, {
      vatRate: Number(vatRate),
      name,
      color,
    });

    console.log(
      `Category ${name} added to company ${companyId}`
    );
  } catch (error) {
    console.error("Error updating category:", error);
    throw error;
  }
}

export { addCategory, updateCategory}