// src/components/Splash.jsx
import React from "react";

export default function Splash({ title = "Aplikasi Monitoring", subtitle = "", style }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      height: "100vh", width: "100vw",
      background: "linear-gradient(135deg,#0ea5e9,#6366f1)",
      color: "white",
      ...style
    }}>
      <div style={{ fontSize: 56, fontWeight: 700 }}>{title}</div>
      {subtitle && <div style={{ marginTop: 8, opacity: 0.9 }}>{subtitle}</div>}
      <div style={{ marginTop: 20 }}>
        <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
          <path d="M12 2v10l4-2 4 6v2H4v-2l4-6 4 2V2z" fill="white" />
        </svg>
      </div>
    </div>
  );
}