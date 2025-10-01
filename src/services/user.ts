import {
  collection,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { deleteDoc, doc, updateDoc } from "firebase/firestore";

import { db } from "../firebase";

async function fetchUserData(uid: string) {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    return userSnap.data();
  } else {
    throw new Error("User document not found");
  }
}

async function createUser(name: string, companyId: string, userId: string) {
  const userRef = doc(db, "users", userId);

  await setDoc(userRef, {
    name,
    company: companyId, // or link to actual company doc id
    createdAt: serverTimestamp(),
  });

  console.log(`User ${userRef.id} added to users`);
  return userRef.id;
}

async function addUserToCompany(
  companyId: string,
  userId: string,
  role: string
) {
  // 1. Add user to company employees subcollection
  const employeeRef = doc(collection(db, "companies", companyId, "employees"));
  await setDoc(employeeRef, {
    userId,
    role,
    createdAt: serverTimestamp(),
  });

  // 2. Update the user’s company
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, {
    company: companyId,
  });

  console.log(`User ${userId} added to company ${companyId} with role ${role}`);
}

async function removeUserFromCompany(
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

export { fetchUserData, addUserToCompany, removeUserFromCompany, createUser };
