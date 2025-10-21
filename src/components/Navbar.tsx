import { Link, useNavigate } from "react-router-dom";

import { ROLES } from "../types/roles";
import { UnstyledButton } from "@mantine/core";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "../context/useAuth";

const Navbar = () => {
  const { currentEmployee } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="flex flex-col h-screen p-5">
      {currentEmployee?.role === ROLES.ADMIN && (
        <ul>
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>

          <li>
            <Link to="/service">Service</Link>
          </li>
          <li>
            <Link to="/tables">Tables</Link>
          </li>
          <li>
            <Link to="/orders">Orders</Link>
          </li>
          <li>
            <Link to="/employees">Employees</Link>
          </li>
        </ul>
      )}
      <div className="mt-auto mb-10">
        {currentEmployee && (
          <div className="text-sm">
            Logged in as:
            <div>{currentEmployee.name} </div>
          </div>
        )}
      </div>
      <UnstyledButton className="logout-button" onClick={handleLogout}>
        Logout
      </UnstyledButton>
    </nav>
  );
};

export default Navbar;
