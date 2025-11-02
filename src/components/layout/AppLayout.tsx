import { AuthProvider } from "../../context/AuthProvider";
import Navigation from "../navigation/Navigation";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <AuthProvider>
      <div className="grid grid-cols-[275px_auto] h-screen">
        <Navigation />
        <div className="relative">
          <Outlet />
        </div>
      </div>
    </AuthProvider>
  );
};

export default AppLayout;
