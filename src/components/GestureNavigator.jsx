// src/components/GestureNavigator.jsx
// Komponen ini membungkus children dan mendeteksi swipe kiri/kanan untuk navigasi.
// Gunakan dengan react-router-dom useNavigate, berikan fungsi navigateLeft / navigateRight.
import React, { useRef } from "react";

export default function GestureNavigator({ children, onSwipeLeft, onSwipeRight }) {
  const startX = useRef(null);
  const startY = useRef(null);
  const threshold = 50; // px minimal untuk dianggap swipe

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    startX.current = t.clientX;
    startY.current = t.clientY;
  };
  const handleTouchEnd = (e) => {
    if (startX.current === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX.current;
    const dy = t.clientY - startY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
      if (dx < 0) {
        onSwipeLeft && onSwipeLeft();
      } else {
        onSwipeRight && onSwipeRight();
      }
    }
    startX.current = null;
    startY.current = null;
  };

  return (
    <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} style={{ height: "100%" }}>
      {children}
    </div>
  );
}