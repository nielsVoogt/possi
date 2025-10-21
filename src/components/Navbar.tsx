import { NavLink, useNavigate } from "react-router-dom";

import { ROLES } from "../types/roles";
import { UnstyledButton } from "@mantine/core";
import { auth } from "../firebase";
import clsx from "clsx";
import { signOut } from "firebase/auth";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
  const { currentEmployee } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const routes = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/products", label: "Products" },
    { to: "/service", label: "Service" },
    { to: "/tables", label: "Tables" },
    { to: "/orders", label: "Orders" },
    { to: "/employees", label: "Employees" },
  ];

  return (
    <nav className="flex flex-col h-screen p-5 bg-background">
      <h1 className="mb-5 ml-2 text-2xl font-bold">POSSI</h1>
      {currentEmployee?.role === ROLES.ADMIN && (
        <>
          {routes.map((route) => (
            <NavigationLink key={route.to} to={route.to} label={route.label} />
          ))}
        </>
      )}
      <div className="mt-auto mb-10">
        {currentEmployee && (
          <div className="text-sm">
            Logged in as:
            <div>{currentEmployee.name} </div>
          </div>
        )}
      </div>
      <UnstyledButton
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
          <line x1="12" y1="2" x2="12" y2="12"></line>
        </svg>
        Logout
      </UnstyledButton>
    </nav>
  );
};

export default Navbar;

const NavigationLink = ({ to, label }: { to: string; label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "px-3 py-2 transition-colors duration-200 flex gap-3 items-center",
          isActive ? "text-white " : "text-gray-400 hover:text-white"
        )
      }
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
      {label}
    </NavLink>
  );
};
