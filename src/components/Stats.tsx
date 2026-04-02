"use client";

import { useTheme } from "@/context/ThemeContext";
import { stats } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

export default function Stats() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <ScrollReveal>
      <div className="flex gap-2 md:gap-4 justify-center px-[3%] md:px-[10%] py-5 md:py-10 relative z-[1] flex-nowrap overflow-x-auto md:flex-wrap md:overflow-visible">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="px-2 md:px-8 py-2 md:py-6 rounded-lg md:rounded-2xl text-center transition-transform duration-300 hover:-translate-y-1 min-w-[76px] md:min-w-[140px] shrink-0 md:shrink"
            style={{
              background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
              backdropFilter: "blur(20px)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
            }}
          >
            <span
              className="block font-black"
              style={{
                 fontSize: "clamp(12px, 4vw, 48px)",
                color: "var(--color-violet)",
                letterSpacing: -1,
              }}
            >
              {stat.value}
            </span>
            <span
              className="block uppercase mt-1.5 text-[6px] md:text-[10px] tracking-[0.7px] md:tracking-[3px]"
              style={{
                fontFamily: "var(--font-dm-mono)",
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
