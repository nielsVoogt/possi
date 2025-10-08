import { getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { db } from "../firebase";
import { doc } from "firebase/firestore";

async function fetchUser(uid: string) {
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
    companyId, // or link to actual company doc id
    createdAt: serverTimestamp(),
  });

  console.log(`User ${userRef.id} added to users`);
  return userRef.id;
}

export { fetchUser, createUser };
