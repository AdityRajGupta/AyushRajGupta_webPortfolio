"use client";

import { useTheme } from "@/context/ThemeContext";
import { stats } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

export default function Stats() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <ScrollReveal>
      <div className="flex gap-4 justify-center px-[6%] md:px-[10%] py-10 relative z-[1] flex-wrap">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="px-8 py-6 rounded-2xl text-center transition-transform duration-300 hover:-translate-y-1"
            style={{
              background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
              backdropFilter: "blur(20px)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
            }}
          >
            <span
              className="block font-black"
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                color: "var(--color-violet)",
                letterSpacing: -2,
              }}
            >
              {stat.value}
            </span>
            <span
              className="block uppercase mt-1.5"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 10,
                letterSpacing: 3,
                color: isDark ? "#7a768e" : "#6b7280",
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
