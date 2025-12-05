import { Route, Routes } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import Forbidden from "./pages/error/Forbidden";
import Join from "./pages/auth/Join";
import Login from "./pages/auth/Login";
import ManageEmployees from "./pages/employees/ManageEmployees";
import ManageProducts from "./pages/productManagement/ManageProducts";
import ManageTables from "./pages/tables/ManageTables";
import NotFound from "./pages/error/NotFound";
import Orders from "./pages/orders/Orders";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLES } from "./constants/roles";
import Register from "./pages/auth/Register";
import Service from "./pages/service/Service";

function App() {
  return (
    <Routes>
      {/* AUTH */}

      <Route path="/" element={<AuthLayout />}>
        <Route index element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join/:inviteCode" element={<Join />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ADMIN ROUTES */}

      <Route element={<AppLayout />}>
        <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
          <Route path="/orders" element={<Orders />} />
          <Route path="/tables" element={<ManageTables />} />
          <Route path="/products" element={<ManageProducts />} />
          <Route path="/employees" element={<ManageEmployees />} />
        </Route>
      </Route>

      {/* EMPLOYEE ROUTES */}

      <Route path="/service" element={<Service />} />

      {/* ERROR PAGES */}

      <Route path="/forbidden" element={<Forbidden />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
