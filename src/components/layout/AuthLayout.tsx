import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="flex flex-col justify-center min-h-screen p-4 bg-black">
      <h1 className="mx-auto text-5xl font-bold text-white">POSSI</h1>
      <div className="p-6 border border-white/10 bg-[#111315] rounded-md max-w-xs w-full mx-auto mt-20">
        <Outlet />
      </div>

      {/* @TODO: Implement the authentication portal */}
      <div id="auth-portal"></div>
    </div>
  );
};

export default AuthLayout;
