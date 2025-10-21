import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-xs">
        <Outlet />
      </div>
    </div>
  );
};

export { AuthLayout };
