import { doc, getDoc } from "firebase/firestore";

import { db } from "../firebase";

async function fetchCompanyData(companyId: string) {
  const companyRef = doc(db, "companies", companyId);
  const companySnap = await getDoc(companyRef);

  if (companySnap.exists()) {
    return companySnap.data();
  } else {
    throw new Error("Company not found");
  }
}

export { fetchCompanyData };
