import {
  ClipboardPenLine,
  Hamburger,
  HandPlatter,
  Power,
  Tag,
  Users,
} from "lucide-react";

import NavigationLink from "./components/NavigationLink";
import { ROLES } from "../../types/roles";
import { UnstyledButton } from "@mantine/core";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const { currentEmployee } = useAuth();
  const navigate = useNavigate();

  const routes = [
    { to: "/products", label: "Products", icon: <Hamburger size={20} /> },
    // {
    //   to: "/service",
    //   label: "Service",
    //   icon: <HandPlatter size={20} />,
    // },
    { to: "/tables", label: "Tables", icon: <Tag size={20} /> },
    { to: "/orders", label: "Orders", icon: <ClipboardPenLine size={20} /> },
    { to: "/employees", label: "Employees", icon: <Users size={20} /> },
  ];

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="flex flex-col h-screen bg-black border-r border-white/20">
      <div className="h-24 p-6 border-b border-white/20">
        <h1 className="flex gap-2 mx-auto text-5xl font-bold text-white">
          {/* <HandPlatter size={42} strokeWidth={2.25} /> */}
          POSSI
        </h1>
      </div>

      <nav className="p-6">
        {currentEmployee?.role === ROLES.ADMIN &&
          routes.map((route) => (
            <NavigationLink
              key={route.to}
              to={route.to}
              label={route.label}
              icon={route.icon}
            />
          ))}
      </nav>

      <div className="p-6 mt-auto">
        {currentEmployee && (
          <div className="text-sm">
            <div className="font-semibold">Logged in as:</div>
            <div className="text-white/70">{currentEmployee.name} </div>
          </div>
        )}
      </div>

      <div className="px-6 py-3 border-t border-white/20">
        <UnstyledButton
          onClick={handleLogout}
          className="flex items-center w-full gap-3 px-4 py-3 -ml-3 -mr-3 text-gray-400 transition-colors duration-200 rounded-md hover:text-white"
        >
          <Power size={20} className="relative -mt-1" />
          <span>Logout</span>
        </UnstyledButton>
      </div>
    </nav>
  );
};

export default Navigation;
