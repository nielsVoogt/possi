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
import { auth, db } from "../firebase";

import { ROLES, type Role } from "../types/roles";
import { addEmployee } from "./employee";
import { createUser } from "./user";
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
    console.error("Error fetching company:", error);
    throw error;
  }
}

async function fetchCompanyData(companyId: string): Promise<Company> {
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
      adminId: userId,
      createdAt: serverTimestamp(),
    });

    const companyId = companyRef.id;

    return companyId;
  } catch (error) {
    console.error("Error creating company and adding employee:", error);
    throw error;
  }
}

async function createInvite({
  companyId,
  role,
  name
}: {
  companyId: string;
  role: Role,
  name: string,
}): Promise<string> {
  try {
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase(); // e.g. "A1B2C3" // <---- THIS NEEDS IMPROVEMENT
    const inviteRef = doc(db, "invites", inviteCode);

    const employeeId = await addEmployee({
      name,
      companyId,
      role,
      inviteCode,
      userId: "", // no userId yet
    });

    await setDoc(inviteRef, {
      companyId,
      employeeId,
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

  const { employeeId, companyId } = inviteSnap.data();

  // Create Firebase Auth user
  const userCred = await createUserWithEmailAndPassword(auth, email, password);
  const userId = userCred.user.uid;

  await createUser({ companyId, userId });
  const employeeRef = doc(db, "companies", companyId, "employees", employeeId);

  await updateDoc(employeeRef, {
    userId,
    inviteCode: "",
  });

  await deleteDoc(inviteRef);

  return { userId, companyId };
}

export {
  fetchCompanyData,
  createCompany,
  createInvite,
  signUpWithInvite,
  fetchCompanyEmployees,
};
