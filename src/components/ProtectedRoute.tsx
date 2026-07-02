import React from "react";
import { Navigate } from "react-router-dom";
import useUserProfile from "../Hooks/useUserProfile";

export default function ProtectedRoute({ children, requireInstructor = false }: any) {
  const { profile, loading } = useUserProfile();

  if (loading) return <div>Cargando...</div>;

  // Si no hay perfil, es porque no está logueado o hubo error
  if (!profile) return <Navigate to="/auth" replace />;

  // Si requiere ser instructor y el rol no coincide
  if (requireInstructor && profile.role !== 'instructor') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}