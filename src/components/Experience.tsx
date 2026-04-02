"use client";

import { useTheme } from "@/context/ThemeContext";
import { experiences } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

export default function Experience() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="px-[5%] md:px-[10%] py-10 md:py-24 relative z-[1]" id="experience">
      <ScrollReveal>
        <span
          className="block mb-3.5"
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 10,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "var(--color-violet)",
          }}
        >
          03. Experience
        </span>
        <h2
          className="mb-6 md:mb-14"
          style={{
            fontSize: "clamp(22px, 6vw, 60px)",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: -1.2,
            color: isDark ? "#eeeaff" : "#1a1a2e",
          }}
        >
          Where I&apos;ve{" "}
          <em
            style={{
              fontFamily: "var(--font-lora)",
              fontStyle: "italic",
              color: "var(--color-violet)",
              fontSize: "0.9em",
            }}
          >
            made an impact.
          </em>
        </h2>
      </ScrollReveal>

      <div className="flex flex-col gap-2.5 md:gap-4">
        {experiences.map((exp, i) => (
          <ScrollReveal key={i} delay={i * 0.1}>
            <div
              className="p-3.5 md:p-9 rounded-xl md:rounded-2xl grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-10 items-start transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl"
              style={{
                background: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.02)",
                backdropFilter: "blur(16px)",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = isDark
                  ? "rgba(124,92,252,0.3)"
                  : "rgba(124,92,252,0.2)";
                (e.currentTarget as HTMLElement).style.background = isDark
                  ? "rgba(255,255,255,0.07)"
                  : "rgba(124,92,252,0.04)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.06)";
                (e.currentTarget as HTMLElement).style.background = isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.02)";
              }}
            >
              <div
                className="leading-relaxed"
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: 8,
                  letterSpacing: 1.2,
                  color: isDark ? "#7a768e" : "#6b7280",
                }}
              >
                {exp.period}
                {exp.duration && (
                  <>
                    <br />
                    {exp.duration}
                  </>
                )}
              </div>
              <div>
                <h3
                  className="text-sm md:text-xl font-extrabold mb-1"
                  style={{
                    letterSpacing: -0.5,
                    color: isDark ? "#eeeaff" : "#1a1a2e",
                  }}
                >
                  {exp.company}
                </h3>
                <div
                  className="mb-1 uppercase"
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: 8,
                    letterSpacing: 1.1,
                    color: "var(--color-violet)",
                  }}
                >
                  {exp.role}
                </div>
                <ul className="list-none space-y-1.5">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-[10px] md:text-sm"
                      style={{
                        color: isDark ? "#7a768e" : "#6b7280",
                        lineHeight: 1.4,
                      }}
                    >
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: "var(--color-violet)" }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
