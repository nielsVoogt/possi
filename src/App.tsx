import { Route, Routes } from "react-router-dom";

import { AppLayout } from "./components/layout/AppLayout";
import { AuthLayout } from "./components/layout/AuthLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Join from "./pages/auth/Join";
import Login from "./pages/auth/Login";
import Orders from "./pages/orders/Orders";
import Products from "./pages/products/Products";
import ProtectedRoute from "./components/ProtectedRoute";
import { ROLES } from "./types/roles";
import Settings from "./pages/settings/Settings";
import SignUp from "./pages/auth/SignUp";

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/join/:inviteCode" element={<Join />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
