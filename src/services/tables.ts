import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase";

interface AddAndUpdateTableParams {
  tableId?: string;
  companyId: string;
  name: string;
  capacity: number;
}

async function addTable({
  name,
  capacity,
  companyId,
}: AddAndUpdateTableParams): Promise<string> {
  try {
    const tableRef = doc(collection(db, "companies", companyId, "tables"));
    await setDoc(tableRef, {
      name,
      capacity,
      createdAt: serverTimestamp(),
    });

    return tableRef.id;
  } catch (error) {
    console.error("Error adding table:", error);
    throw error;
  }
}

async function updateTable({
  tableId,
  name,
  capacity,
  companyId,
}: AddAndUpdateTableParams): Promise<void> {
  try {
    if (!tableId) throw new Error("Table ID is required for update");

    const tableRef = doc(db, "companies", companyId, "tables", tableId);
    await updateDoc(tableRef, {
      name,
      capacity,
      updatedAt: serverTimestamp(),
    });

    console.log(`Table ${name} updated in company ${companyId}`);
  } catch (error) {
    console.error("Error updating table:", error);
    throw error;
  }
}

async function deleteTable({
  companyId,
  tableId,
}: {
  companyId: string;
  tableId: string;
}): Promise<void> {
  try {
    const tableRef = doc(db, "companies", companyId, "tables", tableId);
    await deleteDoc(tableRef);
    console.log(`Table removed`);
  } catch (error) {
    console.error("Error deleting table:", error);
    throw error;
  }
}

export { addTable, updateTable, deleteTable };
