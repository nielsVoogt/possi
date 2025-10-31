import {
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { deleteDoc, doc } from "firebase/firestore";

import type { Employee } from "../types/employee";
import { db } from "../firebase";

async function fetchEmployees({
  companyId,
}: {
  companyId: string;
}): Promise<Employee[]> {
  try {
    // @TODO: Sort by createdAt descending
    const employeesRef = collection(db, "companies", companyId, "employees");
    const q = query(employeesRef, orderBy("createdAt", "desc"));
    const employeesSnap = await getDocs(q);
    const employees = employeesSnap.docs.map((doc) => doc.data() as Employee);
    return employees;
  } catch (error) {
    console.error("Error fetching company employees:", error);
    throw error;
  }
}

interface AddEmployeeParams {
  name: string;
  companyId: string;
  email: string;
  userId: string;
  role: string;
  inviteCode?: string;
}

async function addEmployee({
  name,
  companyId,
  userId,
  role,
  email,
  inviteCode,
}: AddEmployeeParams) {
  try {
    const employeeRef = doc(
      collection(db, "companies", companyId, "employees")
    );

    await setDoc(employeeRef, {
      name,
      userId,
      role,
      email,
      createdAt: serverTimestamp(),
      inviteCode: inviteCode || null,
    });

    console.log(
      `Employee ${userId} added to company ${companyId} with role ${role}`
    );
    return employeeRef.id;
  } catch (error) {
    console.error("Error fetching company employees:", error);
    throw error;
  }
}

async function removeEmployee(
  companyId: string,
  employeeId: string,
  userId: string
) {
  try {
    const employeeRef = doc(
      db,
      "companies",
      companyId,
      "employees",
      employeeId
    );
    await deleteDoc(employeeRef);

    const userRef = doc(db, "users", userId);
    await deleteDoc(userRef);

    console.log(
      `User ${userId} removed from company ${companyId} and user collection`
    );
  } catch (error) {
    console.error("Error fetching company employees:", error);
    throw error;
  }
}

export { addEmployee, removeEmployee, fetchEmployees };
