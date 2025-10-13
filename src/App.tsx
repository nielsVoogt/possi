import { Route, Routes } from "react-router-dom";

import { AppLayout } from "./components/layout/AppLayout";
import { AuthLayout } from "./components/layout/AuthLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Employees from "./pages/employees/Employees";
import Join from "./pages/auth/Join";
import Login from "./pages/auth/Login";
import Orders from "./pages/orders/Orders";
import ProductManagement from "./pages/productManagement/ProductManagement";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLES } from "./types/roles";
import Register from "./pages/auth/Register";
import Service from "./pages/service/Service";
import Tables from "./pages/tables/Tables";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join" element={<Join />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/service" element={<Service />} />
        <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
          <Route path="/tables" element={<Tables />} />
          <Route path="/products" element={<ProductManagement />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/employees" element={<Employees />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
