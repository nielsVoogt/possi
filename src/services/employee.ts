import { collection, serverTimestamp, setDoc } from "firebase/firestore";
import { deleteDoc, doc } from "firebase/firestore";

import { db } from "../firebase";

async function addEmployee({
  name,
  companyId,
  userId,
  role,
  inviteCode,
}: {
  name: string;
  companyId: string;
  userId: string;
  role: string;
  inviteCode?: string;
}) {
  try {
    const employeeRef = doc(
      collection(db, "companies", companyId, "employees")
    );

    await setDoc(employeeRef, {
      name,
      userId,
      role,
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
    // 1. Remove from company employees subcollection
    const employeeRef = doc(
      db,
      "companies",
      companyId,
      "employees",
      employeeId
    );
    await deleteDoc(employeeRef);

    // 2. Remove user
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

export { addEmployee, removeEmployee };
