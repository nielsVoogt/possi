import { AuthProvider } from "../../context/AuthProvider";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <AuthProvider>
      <Navbar />
      <Outlet />
    </AuthProvider>
  );
};

export { AppLayout };
