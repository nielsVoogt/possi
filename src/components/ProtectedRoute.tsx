import { Navigate, Outlet } from "react-router-dom";

import React from "react";
import type { Role } from "../types/role";
import { useAuth } from "../context/useAuth";

interface ProtectedRouteProps {
  roles?: Role[];
  children?: React.ReactNode;
}

const ProtectedRoute = ({ roles, children }: ProtectedRouteProps) => {
  const { user, currentEmployee, loading } = useAuth();

  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  if (
    roles &&
    !roles.some((role) => currentEmployee?.role?.includes(role)) &&
    !loading
  ) {
    console.log("Access denied: insufficient permissions");
    return <Navigate to="/forbidden" replace />;
  }

  return children ?? <Outlet />;
};

export default ProtectedRoute;
