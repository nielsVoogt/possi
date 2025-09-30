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
  const { user, userData, loading } = useAuth();

  console.log(user, userData, loading);

  if (loading) {
    console.log("loading triggered inside ProtectedRoute.tsx");
    return <LoadingOverlay visible={true} />;
  }

  if (!user && !loading) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.some((role) => userData?.role?.includes(role))) {
    return <Navigate to="/dashboard" />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
