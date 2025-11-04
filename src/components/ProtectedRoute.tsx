import { Navigate, Outlet } from "react-router-dom";

import { LoadingOverlay } from "@mantine/core";
import React from "react";
import type { Role } from "../types/role";
import { useAuth } from "../context/useAuth";

interface ProtectedRouteProps {
  roles?: Role[];
  children?: React.ReactNode;
}

const ProtectedRoute = ({ roles, children }: ProtectedRouteProps) => {
  const { user, currentEmployee, loading } = useAuth();

  if (loading) {
    console.log("loading triggered inside ProtectedRoute.tsx");
    // eslint-disable-next-line no-debugger
    debugger;
    return <LoadingOverlay visible={true} />;
  }

  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.some((role) => currentEmployee?.role?.includes(role))) {
    return <Navigate to="/dashboard" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
