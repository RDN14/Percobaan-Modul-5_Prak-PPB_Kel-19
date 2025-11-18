// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginMock, isAuthenticated } from "../services/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  if (isAuthenticated()) {
    navigate("/"); // atau halaman utama
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await loginMock(email, password);
      navigate("/"); // setelah login, buka semua halaman
    } catch (error) {
      setErr(error.message || "Login gagal");
    }
  };

  const continueWithoutLogin = () => {
    navigate("/monitoring");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email</label><br />
          <input value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginTop: 8 }}>
          <label>Password</label><br />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {err && <div style={{ color: "red", marginTop: 8 }}>{err}</div>}
        <div style={{ marginTop: 12 }}>
          <button type="submit">Login</button>
          <button type="button" onClick={continueWithoutLogin} style={{ marginLeft: 8 }}>
            Gunakan tanpa login
          </button>
        </div>
      </form>
    </div>
  );
}