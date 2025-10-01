/* eslint-disable @typescript-eslint/no-unused-vars */
import { Navigate, Outlet } from "react-router-dom";

import { LoadingOverlay } from "@mantine/core";
import React from "react";
import { useAuth } from "../context/useAuth";

const ProtectedRoute = ({
  roles,
  children,
}: {
  roles?: string[];
  children?: React.ReactNode;
}) => {
  const { user, userData, companyData, loading } = useAuth();

  console.log(user, userData, companyData, loading);

  if (loading) {
    console.log("loading triggered inside ProtectedRoute.tsx");
    return <LoadingOverlay visible={true} />;
  }

  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.some((role) => userData?.role?.includes(role))) {
    return <Navigate to="/dashboard" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
