"use client";

import { useTheme } from "@/context/ThemeContext";
import { skillCategories } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";
import { motion } from "framer-motion";

export default function Skills() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const getSkillUrl = (skill: string) =>
    `https://www.google.com/search?q=${encodeURIComponent(skill)}`;

  return (
    <section className="px-[6%] md:px-[10%] py-24 relative z-[1]">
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
          05. Skills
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
          Skills{" "}
          <em
            style={{
              fontFamily: "var(--font-lora)",
              fontStyle: "italic",
              color: "var(--color-violet)",
              fontSize: "0.9em",
            }}
          >
            matrix.
          </em>
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <div className="flex flex-col gap-4">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <div
                className="flex flex-wrap gap-2"
              >
                <span
                  className="px-3.5 py-1.5 rounded-full"
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: 10,
                    letterSpacing: 1.3,
                    border: `1px solid ${isDark ? "rgba(124,92,252,0.45)" : "rgba(124,92,252,0.35)"}`,
                    color: "var(--color-violet)",
                    background: isDark ? "rgba(124,92,252,0.12)" : "rgba(124,92,252,0.08)",
                  }}
                >
                  {category.label}:
                </span>
                {category.skills.map((skill, skillIndex) => (
                  <motion.a
                    key={`${category.label}-${skill}-${skillIndex}`}
                    href={getSkillUrl(skill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full transition-colors duration-150 cursor-pointer no-underline"
                    whileHover={{ y: -0.5 }}
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: 10,
                      letterSpacing: 1.3,
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                      color: isDark ? "#7a768e" : "#6b7280",
                      background: isDark ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.02)",
                    }}
                  >
                    {skill}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
