// src/pages/Profile.jsx
import React from "react";
import { getUser, logout, isAuthenticated } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();
  if (!isAuthenticated()) {
    // proteksi tambahan: pindah ke monitoring bila tidak login
    navigate("/monitoring");
    return null;
  }
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate("/monitoring");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Profil Pengguna</h2>
      <p><strong>Nama:</strong> {user?.name}</p>
      <p><strong>Email (sub):</strong> {user?.sub}</p>
      <p><strong>Dibuat:</strong> {new Date(user?.iat).toLocaleString()}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}