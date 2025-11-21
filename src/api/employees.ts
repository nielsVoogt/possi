import {
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { deleteDoc, doc } from "firebase/firestore";

import type { Employee } from "../types/employee";
import type { Role } from "../types/role";
import { db } from "../firebase";

async function fetchEmployees({
  companyId,
}: {
  companyId: string;
}): Promise<Employee[]> {
  try {
    const employeesRef = collection(db, "companies", companyId, "employees");
    const q = query(employeesRef, orderBy("createdAt", "desc"));
    const employeesSnap = await getDocs(q);
    const employees = employeesSnap.docs.map((doc) => {
      return { id: doc.id, ...doc.data() } as Employee;
    });
    return employees;
  } catch (error) {
    console.error("Error fetching company employees:", error);
    throw error;
  }
}

interface EmployeeParams {
  name: string;
  companyId: string;
  email: string;
  userId: string;
  role: Role;
  inviteCode?: string;
}

async function addEmployee({
  name,
  companyId,
  userId,
  role,
  email,
  inviteCode,
}: EmployeeParams) {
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

async function updateEmployee({
  name,
  email,
  role,
  companyId,
  employeeId,
}: {
  name: string;
  email: string;
  role: Role;
  companyId: string;
  employeeId: string;
}) {
  try {
    const employeeRef = doc(
      db,
      "companies",
      companyId,
      "employees",
      employeeId
    );
    await updateDoc(employeeRef, {
      name,
      email,
      role,
    });

    console.log(`User  was updated in company`);
  } catch (error) {
    console.error("Error updating company employee:", error);
    throw error;
  }
}

async function deleteEmployee({
  companyId,
  email,
  employeeId,
  inviteCode,
}: {
  companyId: string;
  email: string;
  employeeId: string;
  inviteCode?: string;
}): Promise<void> {
  try {
    const employeeRef = doc(
      db,
      "companies",
      companyId,
      "employees",
      employeeId
    );

    await deleteDoc(employeeRef);

    // Delete invite if invite was not yet accepted
    if (inviteCode && inviteCode.length > 0) {
      const inviteRef = doc(db, "invites", inviteCode);
      await deleteDoc(inviteRef);
    }

    console.log(
      `User with ${email} removed from company ${companyId} and user collection`
    );
  } catch (error) {
    console.error("Error deleting employee:", error);
    throw error;
  }
}

export { addEmployee, deleteEmployee, fetchEmployees, updateEmployee };
