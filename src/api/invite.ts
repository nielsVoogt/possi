import { auth, db } from "../firebase";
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
import { createUserWithEmailAndPassword } from "firebase/auth";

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
      name,
      email,
      company: {
        id: company.id,
        name: company.companyName,
      },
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

    // Not sure if this is necessary since the inviteCode is unique
    if (inviteSnap.data().email !== email) {
      throw new Error("Invite email does not match");
    }

    const { employeeId, company, name } = inviteSnap.data();

    const userCred = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const userId = userCred.user.uid;
    const companyId = company.id;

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

    return { userName: name, companyName: company.name };
  } catch (error) {
    console.error("Error signUpWithInvite:", error);
    throw error;
  }
}

export { createInvite, signUpWithInvite };
