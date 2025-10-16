import { AuthProvider } from "../../context/AuthProvider";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <AuthProvider>
      <div className="grid grid-cols-[200px_auto] h-screen">
        <Navbar />
        <Outlet />
      </div>
    </AuthProvider>
  );
};

export { AppLayout };
