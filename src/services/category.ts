import { collection, doc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";

import { db } from "../firebase";

async function addCategory({
  name,
  color,
  companyId 
}: {
  name: string;
  color: string;
  companyId: string;
}): Promise<void> {
  try {
    const categoryRef = doc(
      collection(db, "companies", companyId, "categories")
    );

    await setDoc(categoryRef, {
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
  categoryId,
  name,
  color,
  companyId 
}: {
  categoryId:string
  name: string;
  color: string;
  companyId: string;
}): Promise<void> {
  try {
    const categoryRef = doc(db, "companies", companyId, "categories", categoryId)

    await updateDoc(categoryRef, {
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