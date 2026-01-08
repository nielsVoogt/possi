import {
  ChefHat,
  ClipboardPenLine,
  Gauge,
  Hamburger,
  HandPlatter,
  Power,
  Tag,
  Users,
} from "lucide-react";

import LoggedInAs from "../loggedInAs/LoggedInAs";
import Logo from "../logo/Logo";
import NavigationLink from "./components/NavigationLink";
import { ROLES } from "../../constants/roles";
import { UnstyledButton } from "@mantine/core";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const { currentEmployee } = useAuth();
  const navigate = useNavigate();

  const routes = [
    { to: "/dashboard", label: "Dashboard", icon: <Gauge size={20} /> },
    { to: "/orders", label: "Orders", icon: <ClipboardPenLine size={20} /> },
    { to: "/products", label: "Products", icon: <Hamburger size={20} /> },
    { to: "/tables", label: "Tables", icon: <Tag size={20} /> },
    { to: "/employees", label: "Employees", icon: <Users size={20} /> },
    {
      to: "/service",
      label: "Service",
      icon: <HandPlatter size={20} />,
      target: "_blank",
    },
    {
      to: "/kitchen",
      label: "Kitchen",
      icon: <ChefHat size={20} />,
      target: "_blank",
      disabled: true,
    },
  ];

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="flex flex-col h-screen bg-black border-r border-white/20">
      <div className="flex items-center h-24 p-6 border-b border-white/20">
        <Logo />
      </div>

      <nav className="p-6">
        {currentEmployee?.role === ROLES.ADMIN && (
          <>
            {routes.map((route) => (
              <NavigationLink
                target={route.target}
                disabled={route.disabled}
                label={route.label}
                icon={route.icon}
                key={route.to}
                to={route.to}
              />
            ))}
          </>
        )}
      </nav>

      <div className="p-6 mt-auto">
        <LoggedInAs />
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
