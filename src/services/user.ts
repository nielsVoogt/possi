import { doc, getDoc } from "firebase/firestore";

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

export { fetchUserData };
