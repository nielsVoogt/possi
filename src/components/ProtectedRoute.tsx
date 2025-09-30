import { Navigate, Outlet } from "react-router-dom";

import React from "react";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";

const ProtectedRoute = ({
  roles,
  children,
}: {
  roles?: string[];
  children?: React.ReactNode;
}) => {
  const [user, loading] = useAuthState(auth);

  console.log(user);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.some((role) => user.email?.includes(role))) {
    return <Navigate to="/dashboard" />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
