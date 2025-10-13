import { Link, useNavigate } from "react-router-dom";

import { ROLES } from "../types/roles";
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
    <nav className="navbar">
      <div className="navbar-container">
        {currentEmployee?.role === ROLES.ADMIN && (
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/dashboard" className="nav-links">
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/products" className="nav-links">
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/service" className="nav-links">
                Service
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/tables" className="nav-links">
                Tables
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/orders" className="nav-links">
                Orders
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/employees" className="nav-links">
                Employees
              </Link>
            </li>
          </ul>
        )}
        <div className="mb-10"></div>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
        <div className="mb-10"></div>
      </div>
    </nav>
  );
};

export default Navbar;
