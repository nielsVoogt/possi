import { NavLink } from "react-router-dom";
import clsx from "clsx";

interface NavigationLinkProps {
  to: string;
  label: string;
  icon: React.ReactNode;
  target?: string;
  disabled?: boolean;
}

const NavigationLink = ({
  to,
  label,
  icon,
  target,
  disabled,
}: NavigationLinkProps) => {
  return (
    <NavLink
      to={to}
      target={target}
      className={({ isActive }) =>
        clsx(
          "px-4 -ml-3 -mr-3 rounded-md py-3  flex gap-3 items-center bg-black",
          isActive
            ? " bg-white/5 text-white"
            : "text-gray-400 hover:text-white",
          disabled && "pointer-events-none"
        )
      }
    >
      <div
        className={clsx("flex items-center gap-3", disabled && "opacity-50")}
      >
        {icon}
        {label}
      </div>
    </NavLink>
  );
};
export default NavigationLink;
