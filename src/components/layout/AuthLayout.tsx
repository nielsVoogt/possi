import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="flex flex-col justify-center min-h-screen p-4 bg-black">
      <h1 className="mx-auto text-5xl font-bold text-white">POSSI</h1>
      <Outlet />
    </div>
  );
};

export default AuthLayout;
