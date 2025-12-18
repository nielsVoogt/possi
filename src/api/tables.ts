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

import type { Table } from "../types/table";
import { db } from "../firebase";

async function fetchTables({
  companyId,
}: {
  companyId: string;
}): Promise<Table[]> {
  try {
    const tableRef = collection(db, "companies", companyId, "tables");
    const q = query(tableRef, orderBy("createdAt", "asc"));

    const tableSnap = await getDocs(q);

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

async function createTable({
  table,
  companyId,
}: {
  companyId: string;
  table: Partial<Table>;
}): Promise<string> {
  try {
    const tableRef = doc(collection(db, "companies", companyId, "tables"));

    await setDoc(tableRef, {
      name: table.name,
      capacity: table.capacity,
      location: table.location,
      createdAt: serverTimestamp(),
    });

    return tableRef.id;
  } catch (error) {
    console.error("Error adding table:", error);
    throw error;
  }
}

async function updateTable({
  companyId,
  table,
}: {
  companyId: string;
  table: Partial<Table>;
}): Promise<void> {
  try {
    const { id, name, capacity, location } = table;

    if (!id) throw new Error("Table ID is required for update");

    const tableRef = doc(db, "companies", companyId, "tables", id);

    await updateDoc(tableRef, {
      name,
      capacity,
      location,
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

export { createTable, updateTable, deleteTable, fetchTables };
