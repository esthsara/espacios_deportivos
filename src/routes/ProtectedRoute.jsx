/*import React from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { currentUser, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (requireAdmin && currentUser?.rol !== "ROL_ADMINISTRADOR") {
    return <Navigate to="/cliente" />;
  }

  return children;
};

export default ProtectedRoute;*/
