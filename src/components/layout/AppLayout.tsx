import { AuthProvider } from "../../context/AuthProvider";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <AuthProvider>
      <div className="grid grid-cols-[230px_auto] h-screen">
        <Navbar />
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </AuthProvider>
  );
};

export { AppLayout };
