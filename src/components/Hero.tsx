"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import type { CSSProperties } from "react";
import { useTheme } from "@/context/ThemeContext";
import { personalInfo } from "@/data/resume";

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const cubeRows = [-1, 0, 1];
  const cubeDepth = [3, 2, 1];

  return (
    <section className="min-h-[62vh] md:min-h-[88vh] flex items-center px-[6%] md:px-[10%] pt-14 md:pt-24 pb-8 md:pb-14 relative z-[1]">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,640px)_1px_1fr] items-center gap-4 md:gap-10 w-full">
      <div className="max-w-[640px]">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="inline-flex items-center gap-1.5 px-2.5 md:px-5 py-1 md:py-2 rounded-full mb-3 md:mb-8"
          style={{
            background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: "var(--color-teal)",
              animation: "pulse 2s ease infinite",
            }}
          />
          <span
            className="text-[7px] md:text-[10px] uppercase tracking-[1px] md:tracking-[3px]"
            style={{
              fontFamily: "var(--font-dm-mono)",
              color: isDark ? "#7a768e" : "#6b7280",
            }}
          >
            Oracle 🖥️ | SAMSUNG | Backend Dev 💼 | AI & ML Enthusiast

          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.3, 0, 0, 1], delay: 1.75 }}
          className="mb-3 md:mb-8"
          style={{
            fontSize: "clamp(24px, 7.2vw, 118px)",
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: -1.2,
          }}
        >
          <span
            className="block"
            style={{
              color: "transparent",
              WebkitTextStroke: `1px ${isDark ? "rgba(238,234,255,0.25)" : "rgba(26,26,46,0.2)"}`,
            }}
          >
            {personalInfo.heroHeadline[0]}
          </span>
          <span
            className="block"
            style={{ color: isDark ? "#eeeaff" : "#1a1a2e" }}
          >
            {personalInfo.heroHeadline[1]}
          </span>
          <span className="block" style={{ color: "var(--color-violet)" }}>
            {personalInfo.heroHeadline[2]}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.95 }}
          className="mb-4 md:mb-11 max-w-[560px]"
          style={{
             fontFamily: "var(--font-lora)",
             fontStyle: "italic",
             fontSize: "clamp(10px, 2.9vw, 24px)",
             color: isDark ? "#7a768e" : "#6b7280",
             lineHeight: 1.4,
           }}
        >
          Crafting Intelligence into Every{" "}
          <strong style={{ color: "var(--color-teal)", fontStyle: "normal" }}>
            {personalInfo.heroSubtitleHighlight}
          </strong>
          <br />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.02 }}
          className="hero-middle-wrap"
        >
          <div className="hero-middle-line" />
          <div className="hero-marquee">
            <div className="hero-marquee-track">
              {[
                "Backend Architecture",
                "Spring Boot",
                "EOD Batch Development",
                "Banking System Development",
                "Java",
                "Codex API and CLI Integration",
                "CI/CD pipelines",
                "Kafka",
                "Data Science",
                "Spring MVC",
                "Agile(Scrum and Kanban)"
              ].map((item, idx) => (
                <span key={`${item}-${idx}`} className="hero-marquee-item">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 2.1 }}
          className="flex gap-5 md:gap-3 flex-wrap"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-1 md:gap-2 px-3 md:px-8 py-2 md:py-4 rounded-full text-white text-[8px] md:text-[11px] uppercase tracking-[1px] md:tracking-[2px] no-underline transition-all duration-300 hover:-translate-y-0.5"
            style={{
              fontFamily: "var(--font-dm-mono)",
              background: "var(--color-violet)",
              boxShadow: "0 8px 30px var(--color-violet-glow)",
            }}
          >
            See My Work <ArrowRight size={14} />
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 md:gap-2 px-3 md:px-8 py-2 md:py-4 rounded-full text-[8px] md:text-[11px] uppercase tracking-[1px] md:tracking-[2px] no-underline transition-all duration-200"
            style={{
              fontFamily: "var(--font-dm-mono)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              color: isDark ? "#7a768e" : "#6b7280",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.borderColor = "var(--color-violet)";
              (e.target as HTMLElement).style.color = "var(--color-violet)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.borderColor = isDark
                ? "rgba(255,255,255,0.08)"
                : "rgba(0,0,0,0.08)";
              (e.target as HTMLElement).style.color = isDark ? "#7a768e" : "#6b7280";
            }}
          >
            <FileText size={14} /> View CV
          </a>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scaleY: 0.65 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 0.65, delay: 2.08 }}
        className="hidden lg:block h-[62vh] w-px justify-self-center"
        style={{
          background: isDark
            ? "linear-gradient(180deg, transparent 0%, rgba(124,92,252,0.55) 50%, transparent 100%)"
            : "linear-gradient(180deg, transparent 0%, rgba(124,92,252,0.45) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div className="hidden lg:flex justify-center hero-cube-panel">
        <div className="hero-cube-viewport">
          <div className="hero-cube-rotator">
            <div className="hero-cube-container" aria-hidden="true">
              {[0, 1, 2].map((cube) => (
                <div key={cube} className="hero-cube">
                  {cubeRows.map((x) => (
                    <div
                      key={`${cube}-${x}`}
                      className="hero-cube-column"
                      style={{ "--x": x, "--y": 0 } as CSSProperties}
                    >
                      {cubeDepth.map((i) => (
                        <span key={`${cube}-${x}-${i}`} style={{ "--i": i } as CSSProperties} />
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="lg:hidden flex justify-center mt-1 mb-1 pointer-events-none">
        <div className="hero-cube-panel hero-cube-panel-mobile">
          <div className="hero-cube-viewport hero-cube-viewport-mobile">
            <div className="hero-cube-rotator hero-cube-rotator-mobile">
              <div className="hero-cube-container hero-cube-container-mobile" aria-hidden="true">
                {[0, 1, 2].map((cube) => (
                  <div key={`mobile-${cube}`} className="hero-cube">
                    {cubeRows.map((x) => (
                      <div
                        key={`mobile-${cube}-${x}`}
                        className="hero-cube-column"
                        style={{ "--x": x, "--y": 0 } as CSSProperties}
                      >
                        {cubeDepth.map((i) => (
                          <span key={`mobile-${cube}-${x}-${i}`} style={{ "--i": i } as CSSProperties} />
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
