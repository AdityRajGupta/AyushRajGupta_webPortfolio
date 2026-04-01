"use client";

import { useTheme } from "@/context/ThemeContext";

export default function NebulaBackground() {
  const { theme } = useTheme();

  if (theme === "light") {
    return (
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: 700,
            height: 700,
            background: "rgba(124, 92, 252, 0.05)",
            filter: "blur(140px)",
            top: -200,
            right: -200,
            animation: "drift1 18s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 500,
            height: 500,
            background: "rgba(0, 229, 200, 0.04)",
            filter: "blur(140px)",
            bottom: -100,
            left: -150,
            animation: "drift2 22s ease-in-out infinite",
          }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          background: "rgba(124, 92, 252, 0.12)",
          filter: "blur(140px)",
          top: -200,
          right: -200,
          animation: "drift1 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          background: "rgba(0, 229, 200, 0.07)",
          filter: "blur(140px)",
          bottom: -100,
          left: -150,
          animation: "drift2 22s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          background: "rgba(124, 92, 252, 0.08)",
          filter: "blur(140px)",
          top: "40%",
          left: "30%",
          animation: "drift3 26s ease-in-out infinite",
        }}
      />
    </div>
  );
}
