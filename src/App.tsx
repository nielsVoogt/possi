import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";
import AuthLayout from "./components/layout/AuthLayout";
import { AuthProvider } from "./context/AuthProvider";
import Dashboard from "./pages/dashboard/Dashboard";
import Forbidden from "./pages/error/Forbidden";
import Join from "./pages/auth/Join";
import Login from "./pages/auth/Login";
import ManageEmployees from "./pages/employees/ManageEmployees";
import ManageProducts from "./pages/productManagement/ManageProducts";
import ManageTables from "./pages/tables/ManageTables";
import NotFound from "./pages/error/NotFound";
import Orders from "./pages/orders/Orders";
import OrdersAg from "./pages/orders-ag/OrdersAg";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLES } from "./constants/roles";
import Register from "./pages/auth/Register";
import Seed from "./pages/seed/Seed";
import Service from "./pages/service/Service";

function App() {
  return (
    <Routes>
      {/* AUTH */}

      <Route element={<AuthLayout />}>
        <Route index element={<Navigate to="/login" replace />} />
        <Route
          path="/login"
          element={
            <AuthProvider>
              <Login />
            </AuthProvider>
          }
        />
        <Route path="/join/:inviteCode" element={<Join />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* ADMIN ROUTES */}

      <Route element={<AppLayout />}>
        <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />

          <Route path="/tables" element={<ManageTables />} />
          <Route path="/products" element={<ManageProducts />} />
          <Route path="/employees" element={<ManageEmployees />} />

          {/* Testing out AG-Grid in different view */}
          <Route path="/orders-ag" element={<OrdersAg />} />

          {/* Dev only seed page */}
          {/* <Route path="/seed" element={<Seed />} /> */}
        </Route>
      </Route>

      {/* EMPLOYEE ROUTES */}

      <Route
        path="/service"
        element={
          <AuthProvider>
            <Service />
          </AuthProvider>
        }
      />

      {/* ERROR PAGES */}

      <Route path="/forbidden" element={<Forbidden />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
