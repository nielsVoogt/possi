import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

import { createUser } from "./user";
import { db } from "../firebase";

const functions = getFunctions();

async function fetchCompanyData(companyId: string) {
  try {
    // 1️⃣ Fetch company document
    const companyRef = doc(db, "companies", companyId);
    const companySnap = await getDoc(companyRef);

    if (!companySnap.exists()) {
      throw new Error("Company not found");
    }

    const companyData = { id: companySnap.id, ...companySnap.data() };

    // 2️⃣ Fetch employees subcollection
    const employeesRef = collection(db, "companies", companyId, "employees");
    const employeesSnap = await getDocs(employeesRef);

    const employees = employeesSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // 3️⃣ Combine company + employees
    return {
      ...companyData,
      employees,
    };
  } catch (error) {
    console.error("Error fetching company data:", error);
    throw error;
  }
}

async function createCompany(companyName: string, userId: string) {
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
      role: "ADMIN",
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

async function createUserAndAddToCompany(
  email: string,
  password: string,
  displayName: string,
  companyId: string,
  role: string
) {
  const createFn = httpsCallable(functions, "createUserAndAddToCompany");

  try {
    const result = await createFn({
      email,
      password,
      displayName,
      companyId,
      role,
    });
    console.log("Created user and added to company:", result.data);
  } catch (error) {
    console.error("Error:", error);
  }
}

export { fetchCompanyData, createCompany, createUserAndAddToCompany };
