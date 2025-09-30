import { Navigate, Outlet } from "react-router-dom";

import React from "react";
// import { auth } from "../firebase";
// import { useAuthState } from "react-firebase-hooks/auth";
import { useAuth } from "../context/useAuth";

const ProtectedRoute = ({
  roles,
  children,
}: {
  roles?: string[];
  children?: React.ReactNode;
}) => {
  const { user, userData, loading } = useAuth();

  if (loading && !userData) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/" />;
  }

  if (roles && !roles.some((role) => userData?.role?.includes(role))) {
    return <Navigate to="/dashboard" />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
