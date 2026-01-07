import { NavLink } from "react-router-dom";
import clsx from "clsx";

interface NavigationLinkProps {
  to: string;
  label: string;
  icon: React.ReactNode;
  target?: string;
}

const NavigationLink = ({ to, label, icon, target }: NavigationLinkProps) => {
  return (
    <NavLink
      to={to}
      target={target}
      className={({ isActive }) =>
        clsx(
          "px-4 -ml-3 -mr-3 rounded-md py-3  flex gap-3 items-center bg-black",
          isActive ? " bg-white/5 text-white" : "text-gray-400 hover:text-white"
        )
      }
    >
      {icon}
      {label}
    </NavLink>
  );
};
export default NavigationLink;
