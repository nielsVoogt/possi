import Logo from "../logo/Logo";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="flex flex-col min-h-screen p-4 pt-32 bg-black">
      <Logo className="mx-auto" />
      <Outlet />
    </div>
  );
};

export default AuthLayout;
