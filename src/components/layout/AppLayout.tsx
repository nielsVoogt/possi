import { AuthProvider } from "../../context/AuthProvider";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const AppLayout = () => {
  const { loading, currentEmployee, companyData, user } = useAuth();
  console.log(loading, currentEmployee, companyData, user);
  return (
    <AuthProvider>
      <Navbar />
      <Outlet />
    </AuthProvider>
  );
};

export { AppLayout };
