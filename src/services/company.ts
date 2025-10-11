import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

import type { Company } from "../types/company";
import type { Employee } from "../types/employee";
import { db } from "../firebase";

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

export { fetchCompanyData, createCompany, fetchCompanyEmployees };
