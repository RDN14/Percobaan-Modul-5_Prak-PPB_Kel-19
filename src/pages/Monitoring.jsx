// src/components/Pagination.jsx
import React from "react";

export default function Pagination({ page, pageSize, totalItems, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const handlePrev = () => {
    if (page > 1) onPageChange(page - 1);
  };
  const handleNext = () => {
    if (page < totalPages) onPageChange(page + 1);
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12 }}>
      <button onClick={handlePrev} disabled={page <= 1}>Sebelumnya</button>
      <span>Halaman {page} / {totalPages}</span>
      <button onClick={handleNext} disabled={page >= totalPages}>Berikutnya</button>
    </div>
  );
}