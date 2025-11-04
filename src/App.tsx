import { Route, Routes } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import { AuthProvider } from "./context/AuthProvider";
import Dashboard from "./pages/dashboard/Dashboard";
import ErrorPage from "./pages/error/ErrorPage";
import Join from "./pages/auth/Join";
import Login from "./pages/auth/Login";
import ManageEmployees from "./pages/employees/ManageEmployees";
import ManageProducts from "./pages/productManagement/ManageProducts";
import ManageTables from "./pages/tables/ManageTables";
import Orders from "./pages/orders/Orders";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLES } from "./constants/roles";
import Register from "./pages/auth/Register";
import Service from "./pages/service/Service";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join" element={<Join />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route
        path="/service"
        element={
          <AuthProvider>
            <Service />
          </AuthProvider>
        }
      />

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
          <Route path="/tables" element={<ManageTables />} />
          <Route path="/products" element={<ManageProducts />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/employees" element={<ManageEmployees />} />
        </Route>
      </Route>

      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}

export default App;
