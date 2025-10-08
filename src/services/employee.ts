import { collection, serverTimestamp, setDoc } from "firebase/firestore";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";

import { db } from "../firebase";

async function addEmployee({
  companyId,
  userId,
  role,
}: {
  companyId: string;
  userId: string;
  role: string;
}) {
  try {
    // 1. Add user to company employees subcollection
    const employeeRef = doc(
      collection(db, "companies", companyId, "employees")
    );
    await setDoc(employeeRef, {
      userId,
      role,
      createdAt: serverTimestamp(),
    });

    // 2. Update the user’s company
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, { companyId });

    console.log(
      `Employee ${userId} added to company ${companyId} with role ${role}`
    );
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
  // 1. Remove from company employees subcollection
  const employeeRef = doc(db, "companies", companyId, "employees", employeeId);
  await deleteDoc(employeeRef);

  // 2. Remove user
  const userRef = doc(db, "users", userId);
  await deleteDoc(userRef);

  console.log(
    `User ${userId} removed from company ${companyId} and user collection`
  );
}

export { addEmployee, removeEmployee };
