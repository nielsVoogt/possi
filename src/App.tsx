import { Route, Routes } from "react-router-dom";

import { AppLayout } from "./components/layout/AppLayout";
import { AuthLayout } from "./components/layout/AuthLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Employees from "./pages/employees/Employees";
import Join from "./pages/auth/Join";
import Login from "./pages/auth/Login";
import Orders from "./pages/orders/Orders";
import Products from "./pages/products/Products";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLES } from "./types/roles";
import SignUp from "./pages/auth/SignUp";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index path="/login" element={<Login />} />
        <Route path="/join" element={<Join />} />
        <Route path="/signUp" element={<SignUp />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/employees" element={<Employees />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
