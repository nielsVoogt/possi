import { Navigate, Outlet } from "react-router-dom";

import { LoadingOverlay } from "@mantine/core";
import React from "react";
import { useAuth } from "../context/useAuth";

interface ProtectedRouteProps {
  roles?: string[];
  children?: React.ReactNode;
}

const ProtectedRoute = ({ roles, children }: ProtectedRouteProps) => {
  const { user, currentEmployee, companyData, loading } = useAuth();

  console.log(user, currentEmployee, companyData, loading);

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
