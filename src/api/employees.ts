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

async function createEmployee({
  companyId,
  employee,
}: {
  employee: Partial<Employee>;
  companyId: string;
}): Promise<string> {
  try {
    const { name, userId, role, email, inviteCode } = employee;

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
  companyId,
  employee,
}: {
  employee: Partial<Employee>;
  companyId: string;
}) {
  try {
    const { id: employeeId, name, email, role } = employee;

    if (!employeeId) {
      throw new Error("Employee ID is required for update");
    }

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
  employee,
}: {
  companyId: string;
  employee: Partial<Employee>;
}): Promise<void> {
  try {
    const { email, id: employeeId, inviteCode } = employee;

    if (!employeeId) {
      throw new Error("Employee ID is required for deletion");
    }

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

export { createEmployee, deleteEmployee, fetchEmployees, updateEmployee };
