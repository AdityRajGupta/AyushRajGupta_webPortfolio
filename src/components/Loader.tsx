"use client";

import { useEffect, useState } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => {
        setHidden(true);
        onComplete();
      }, 700);
    }, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center flex-col w-screen h-screen"
      style={{
        background: "#111111",
        animation: exiting ? "exitSlide 0.7s cubic-bezier(0.76,0,0.24,1) forwards" : undefined,
      }}
    >
      <div className="relative flex items-center justify-center">
        <span
          className="text-transparent whitespace-nowrap"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(34px, 12vw, 150px)",
            WebkitTextStroke: "2px #f8f7f4",
            letterSpacing: 3,
          }}
        >
          AYUSH R. GUPTA
        </span>
        <div
          className="absolute top-0 left-0 h-full overflow-hidden whitespace-nowrap"
          style={{
            width: 0,
            animation: "fillReveal 1.4s cubic-bezier(0.77,0,0.18,1) 0.3s forwards",
          }}
        >
          <span
            className="whitespace-nowrap"
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(34px, 12vw, 150px)",
              color: "var(--color-violet)",
              letterSpacing: 3,
            }}
          >
            AYUSH R. GUPTA
          </span>
        </div>
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            height: 2,
            background: "var(--color-violet)",
            width: 0,
            animation: "lineExpand 0.8s ease 1.8s forwards",
            boxShadow: "0 0 20px rgba(124,92,252,0.6)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: 2,
            background: "var(--color-violet)",
            width: 0,
            animation: "lineExpand 0.8s ease 1.8s forwards",
            boxShadow: "0 0 20px rgba(124,92,252,0.6)",
          }}
        />
      </div>
    </div>
  );
}
