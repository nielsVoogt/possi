import type { Company, Employee } from "../types/company";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { addUserToCompany, createUser } from "./user";
import { auth, db } from "../firebase";

import { ROLES, type Role } from "../types/roles";
import { createUserWithEmailAndPassword } from "firebase/auth";

async function fetchCompanyEmployees(companyId: string): Promise<Employee[]> {
  try {
    const employeesRef = collection(db, "companies", companyId, "employees");
    const employeesSnap = await getDocs(employeesRef);

    const employees: Employee[] = employeesSnap.docs.map(
      (doc) => doc.data() as Employee
    );

    return employees;
  } catch (error) {
    console.error("Error fetching company employees:", error);
    throw error;
  }
}

async function fetchCompany(companyId: string): Promise<Company> {
  try {
    const companyRef = doc(db, "companies", companyId);
    const companySnap = await getDoc(companyRef);

    const company = {
      id: companyRef.id,
      ...companySnap.data(),
    } as Company;

    return company;
  } catch (error) {
    console.error("Error fetching company employees:", error);
    throw error;
  }
}

async function fetchCompanyData(companyId: string) {
  try {
    const [company, employees] = await Promise.all([
      fetchCompany(companyId),
      fetchCompanyEmployees(companyId),
    ]);

    return {
      ...company,
      employees,
    };
  } catch (error) {
    console.error("Error fetching company data:", error);
    throw error;
  }
}

async function createCompany(
  companyName: string,
  userId: string
): Promise<string> {
  try {
    // 1️⃣ Create company
    const companyRef = await addDoc(collection(db, "companies"), {
      companyName,
      createdAt: serverTimestamp(),
    });

    const companyId = companyRef.id;

    console.log("Created company with ID:", companyId);

    await createUser("test username", companyId, userId);

    // 2️⃣ Add creating user to company's employees subcollection
    const employeeRef = doc(
      collection(db, "companies", companyId, "employees")
    );

    await setDoc(employeeRef, {
      userId,
      role: ROLES.ADMIN,
      createdAt: serverTimestamp(),
    });

    await updateDoc(companyRef, {
      adminId: userId,
    });

    console.log(`Added user ${userId} as 'ADMIN' in company ${companyId}`);

    return companyId;
  } catch (error) {
    console.error("Error creating company and adding employee:", error);
    throw error;
  }
}

async function createInvite({
  companyId,
  role,
}: {
  companyId: string;
  role: Role;
}): Promise<string> {
  try {
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase(); // e.g. "A1B2C3" // <---- THIS NEEDS IMPROVEMENT
    const inviteRef = doc(db, "invites", inviteCode);

    await setDoc(inviteRef, {
      role,
      companyId,
      createdAt: serverTimestamp(),
    });

    return inviteCode;
  } catch (error) {
    console.error("Error creating invite:", error);
    throw error;
  }
}

async function signUpWithInvite(
  email: string,
  password: string,
  inviteCode: string
) {
  // 1. Validate invite
  const inviteRef = doc(db, "invites", inviteCode);
  const inviteSnap = await getDoc(inviteRef);

  if (!inviteSnap.exists()) {
    throw new Error("Invalid or expired invite code");
  }

  const { role, companyId } = inviteSnap.data();

  // Create Firebase Auth user
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const uid = userCred.user.uid;

  // Add to company employees
  await addUserToCompany(companyId, uid, role);

  // Mark invite as used
  await deleteDoc(inviteRef);

  return { uid, role, companyId };
}

export { fetchCompanyData, createCompany, createInvite, signUpWithInvite };
