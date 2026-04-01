"use client";

import { useTheme } from "@/context/ThemeContext";
import { aboutCode, personalInfo } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

export default function About() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  return (
    <section className="px-[6%] md:px-[10%] py-24 relative z-[1]" id="about">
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
          04. About
        </span>
        <h2
          className="mb-14"
          style={{
            fontSize: "clamp(32px, 5vw, 60px)",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: -2,
            color: isDark ? "#eeeaff" : "#1a1a2e",
          }}
        >
          Behind the{" "}
          <em
            style={{
              fontFamily: "var(--font-lora)",
              fontStyle: "italic",
              color: "var(--color-violet)",
              fontSize: "0.9em",
            }}
          >
            model.
          </em>
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ScrollReveal delay={0.1}>
          <div
            className="p-8 md:p-12 rounded-3xl h-full relative overflow-hidden transition-all duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:shadow-xl"
            style={{
              background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)",
              backdropFilter: "blur(16px)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"}`,
            }}
          >
            <div
              className="mb-7"
              style={{
                fontSize: "clamp(20px, 2.8vw, 30px)",
                fontWeight: 800,
                lineHeight: 1.3,
                letterSpacing: -1,
                color: isDark ? "#eeeaff" : "#1a1a2e",
              }}
            >
              I don&apos;t just work with data. I make it{" "}
              <span style={{ color: "var(--color-violet)" }}>tell stories</span>{" "}
              worth listening to.
            </div>
            <div
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 13,
                color: isDark ? "#7a768e" : "#6b7280",
                lineHeight: 2,
              }}
            >
              {personalInfo.profileSummary}
              <br />
              <br />
              Published Review Paper on IoT Security — Yes, I&apos;m that guy.
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div
            className="p-8 md:p-12 rounded-3xl h-full relative overflow-hidden transition-all duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:shadow-xl"
            style={{
              background: isDark ? "#000" : "#1a1a2e",
              border: `1px solid rgba(124,92,252,0.2)`,
              position: "relative",
              overflow: "hidden",
              transition: "transform 240ms ease, box-shadow 240ms ease",
              transform: glow.active ? "translateY(-2px)" : "translateY(0px)",
              boxShadow: glow.active
                ? "0 18px 44px rgba(124,92,252,0.2)"
                : "0 0 0 rgba(124,92,252,0)",
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setGlow({ x, y, active: true });
            }}
            onMouseEnter={() => setGlow((prev) => ({ ...prev, active: true }))}
            onMouseLeave={() => setGlow((prev) => ({ ...prev, active: false }))}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[1px] transition-opacity duration-300"
              style={{
                opacity: glow.active ? 1 : 0,
                background: `radial-gradient(220px circle at ${glow.x}% ${glow.y}%, rgba(124,92,252,0.3), transparent 55%)`,
              }}
            />
            <div
              className="relative z-[1]"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 13,
                lineHeight: 2,
              }}
            >
              <div style={{ color: "#555" }}>{"// ayushProfile.java"}</div>
              {aboutCode.split("\n").map((line, i) => (
                <div key={i} style={{ whiteSpace: "pre" }}>
                  {line.includes("class") ? (
                    <>
                      <span style={{ color: "var(--color-violet)" }}>class</span>{" "}
                      <span style={{ color: "var(--color-teal)" }}>
                        {line.replace("class ", "").replace(":", "")}
                      </span>
                      :
                    </>
                  ) : line.includes("True") || line.includes("False") ? (
                    <>
                      <span style={{ color: "#ccc" }}>
                        {line.split("=")[0]}=
                      </span>
                      <span style={{ color: "#79c0ff" }}>
                        {line.split("=")[1]?.includes("▌")
                          ? (
                            <>
                              {line.split("=")[1].replace("▌", "")}
                              <span
                                style={{
                                  color: "var(--color-violet)",
                                  animation: "blink 1s step-end infinite",
                                }}
                              >
                                ▌
                              </span>
                            </>
                          )
                          : line.split("=")[1]}
                      </span>
                    </>
                  ) : line.includes('"') ? (
                    <>
                      <span style={{ color: "#ccc" }}>
                        {line.split("=")[0]}=
                      </span>
                      <span style={{ color: "#e6a050" }}>
                        {line.split("=")[1]}
                      </span>
                    </>
                  ) : line.includes("float") ? (
                    <>
                      <span style={{ color: "#ccc" }}>
                        {line.split("=")[0]}=
                      </span>
                      <span style={{ color: "#79c0ff" }}>
                        {line.split("=")[1]}
                      </span>
                    </>
                  ) : (
                    <span style={{ color: "#ccc" }}>{line}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
