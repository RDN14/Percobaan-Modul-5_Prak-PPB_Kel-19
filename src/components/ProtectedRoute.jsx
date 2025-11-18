// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../services/auth";

export default function ProtectedRoute({ children }) {
  // Jika belum login, redirect ke /monitoring (akses publik)
  if (!isAuthenticated()) {
    return <Navigate to="/monitoring" replace />;
  }
  return children;
}