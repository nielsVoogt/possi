import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import type { Table } from "../types/table";
import { db } from "../firebase";

interface AddAndUpdateTableParams {
  tableId?: string;
  companyId: string;
  name: string;
  capacity: number;
}

async function fetchTables({
  companyId,
}: {
  companyId: string;
}): Promise<Table[]> {
  try {
    const tableRef = collection(db, "companies", companyId, "tables");
    const tableSnap = await getDocs(tableRef);

    const tables = tableSnap.docs.map(
      (doc) =>
        ({
          id: doc.id,
          ...doc.data(),
        } as Table)
    );
    return tables;
  } catch (error) {
    console.error("Error fetching tables:", error);
    throw error;
  }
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

export { addTable, updateTable, deleteTable, fetchTables };
