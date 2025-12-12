import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import type { Company } from "../types/company";
import type { Role } from "../types/role";
import { createEmployee } from "./employees";
import { createUser } from "./user";

async function createInvite({
  company,
  role,
  name,
  email,
}: {
  company: Company;
  role: Role;
  name: string;
  email: string;
}): Promise<string> {
  try {
    if (!company.id) {
      throw new Error("Company ID is required to create an invite");
    }

    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase(); // e.g. "A1B2C3" // <---- @TODO: THIS NEEDS IMPROVEMENT
    const inviteRef = doc(db, "invites", inviteCode);

    const employeeId = await createEmployee({
      employee: {
        name,
        email,
        role,
        inviteCode,
        userId: "", // no userId yet
      },
      companyId: company.id,
    });

    await setDoc(inviteRef, {
      companyId: company.id,
      employeeId,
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
}): Promise<{ userName: string; companyName: string }> {
  try {
    const inviteRef = doc(db, "invites", inviteCode);
    const inviteSnap = await getDoc(inviteRef);

    // Doing some basic validation here

    if (!inviteSnap.exists()) {
      throw new Error("Invalid or expired invite code");
    }

    const { employeeId, companyId } = inviteSnap.data();

    const userCred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    // USER IS NOW AUTHENTICATED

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

    const employeeSnap = await getDoc(employeeRef);

    const companyRef = doc(db, "companies", companyId);
    const companySnap = await getDoc(companyRef);

    await deleteDoc(inviteRef);
    await signOut(auth);

    return {
      userName: employeeSnap.data()?.name,
      companyName: companySnap.data()?.name,
    };
  } catch (error) {
    console.error("Error signUpWithInvite:", error);
    throw error;
  }
}

export { createInvite, signUpWithInvite };
