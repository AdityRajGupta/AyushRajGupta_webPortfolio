"use client";

import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { projects } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";

export default function Projects() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="px-[5%] md:px-[10%] py-10 md:py-24 relative z-[1]" id="work">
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
          02. Work Protfolio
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
          Projects that{" "}
          <em
            style={{
              fontFamily: "var(--font-lora)",
              fontStyle: "italic",
              color: "var(--color-violet)",
              fontSize: "0.9em",
            }}
          >
            actually matter.
          </em>
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-1.5 md:gap-4">
        {projects.map((project, i) => (
          <ScrollReveal key={project.index} delay={i * 0.08}>
            <div
              className="group p-2.5 md:p-8 rounded-lg md:rounded-2xl relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-xl h-full"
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
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(124,92,252,0.06) 0%, transparent 60%)",
                }}
              />

              <div className="relative z-10">
                {project.image && (
                  <div className="relative w-full h-16 md:h-40 rounded-md md:rounded-xl overflow-hidden mb-2 md:mb-5">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(4,4,14,0) 50%, rgba(4,4,14,0.25) 100%)",
                      }}
                    />
                  </div>
                )}

                <div className="flex items-center justify-between mb-1.5 md:mb-4">
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                       fontSize: 6.5,
                       letterSpacing: 1,
                      color: isDark ? "#7a768e" : "#9ca3af",
                    }}
                  >
                    {project.index}
                  </span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                       className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: "var(--color-violet)" }}
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>

                 <h3
                   className="text-[11px] md:text-lg font-bold mb-1 md:mb-2.5 leading-snug"
                  style={{ color: isDark ? "#eeeaff" : "#1a1a2e" }}
                >
                  {project.name}
                </h3>

                 <p
                   className="mb-1.5 md:mb-4"
                   style={{
                     fontFamily: "var(--font-dm-mono)",
                     fontSize: 7.5,
                     color: isDark ? "#7a768e" : "#6b7280",
                     lineHeight: 1.35,
                   }}
                 >
                   {project.description}
                 </p>

                 <div className="flex flex-wrap gap-1 md:gap-2">
                   {project.tags.map((tag) => (
                     <span
                       key={tag}
                       className="px-1.5 py-0.5 md:px-3 md:py-1 rounded-full transition-all duration-200 group-hover:border-violet-400/40"
                       style={{
                         fontFamily: "var(--font-dm-mono)",
                         fontSize: 6,
                         letterSpacing: 0.7,
                         textTransform: "uppercase",
                        border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                        color: isDark ? "#7a768e" : "#6b7280",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
