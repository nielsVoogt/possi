import { auth, db } from "../firebase";
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import type { Role } from "../constants/roles";
import { addEmployee } from "./employees";
import { createUser } from "./user";
import { createUserWithEmailAndPassword } from "firebase/auth";

async function createInvite({
  companyId,
  role,
  name,
  email,
}: {
  companyId: string;
  role: Role;
  name: string;
  email: string;
}): Promise<string> {
  try {
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase(); // e.g. "A1B2C3" // <---- THIS NEEDS IMPROVEMENT
    const inviteRef = doc(db, "invites", inviteCode);

    const employeeId = await addEmployee({
      name,
      email,
      companyId,
      role,
      inviteCode,
      userId: "", // no userId yet
    });

    await setDoc(inviteRef, {
      companyId,
      employeeId,
      email,
      createdAt: serverTimestamp(),
    });

    return inviteCode;
  } catch (error) {
    console.error("Error creating invite:", error);
    throw error;
  }
}

async function signUpWithInvite({
  email,
  password,
  inviteCode,
}: {
  email: string;
  password: string;
  inviteCode: string;
}): Promise<{ userId: string; companyId: string }> {
  try {
    const inviteRef = doc(db, "invites", inviteCode);
    const inviteSnap = await getDoc(inviteRef);

    // Doing some basic validation here

    if (!inviteSnap.exists()) {
      throw new Error("Invalid or expired invite code");
    }

    // Not sure if this is necessary since the inviteCode is unique
    if (inviteSnap.data().email !== email) {
      throw new Error("Invite email does not match");
    }

    const { employeeId, companyId } = inviteSnap.data();

    const userCred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const userId = userCred.user.uid;

    await createUser({ companyId, userId });
    const employeeRef = doc(
      db,
      "companies",
      companyId,
      "employees",
      employeeId
    );

    await updateDoc(employeeRef, {
      userId,
      inviteCode: "",
    });

    await deleteDoc(inviteRef);

    return { userId, companyId };
  } catch (error) {
    console.error("Error signUpWithInvite:", error);
    throw error;
  }
}

export { createInvite, signUpWithInvite };
