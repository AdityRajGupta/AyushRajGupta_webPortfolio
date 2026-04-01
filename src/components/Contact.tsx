"use client";

import {
  Mail,
  Phone,
  FileText,
  ArrowRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useTheme } from "@/context/ThemeContext";
import { personalInfo } from "@/data/resume";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

export default function Contact({
  onTriggerMeltdown,
  isMeltdown,
}: {
  onTriggerMeltdown: () => void;
  isMeltdown: boolean;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [footerGlow, setFooterGlow] = useState({ x: 50, y: 50, active: false });

  const socialLinks = [
    {
      icon: <FileText size={14} />,
      label: "Resume",
      href: personalInfo.resumeUrl,
    },
    {
      icon: <GithubIcon size={14} />,
      label: "GitHub",
      href: personalInfo.github,
    },
    {
      icon: <LinkedinIcon size={14} />,
      label: "LinkedIn",
      href: personalInfo.linkedin,
    },
    {
      icon: <Phone size={14} />,
      label: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
  ];

  return (
    <footer className="px-[6%] md:px-[10%] pt-24 pb-16 text-center relative z-[1]">
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(124,92,252,0.08), transparent 60%)",
        }}
      />

      <ScrollReveal>
        <h2
          className="relative mb-4 text-center"
          style={{
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: 900,
            letterSpacing: -3,
            color: isDark ? "#eeeaff" : "#1a1a2e",
          }}
        >
          Think Less. {" "} {" "} {" "}
          <em
            style={{
              fontFamily: "var(--font-lora)",
              fontStyle: "italic",
              color: "var(--color-violet)",
            }}
          >
            Build More.
          </em>
        </h2>

        <p
          className="mb-12"
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 12,
            letterSpacing: 2,
            color: isDark ? "#7a768e" : "#6b7280",
          }}
        >
          Oracle · Backend Dev · Bengaluru 
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-[11px] uppercase tracking-[2px] no-underline transition-all duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:shadow-xl mb-14"
          style={{
            fontFamily: "var(--font-dm-mono)",
            background: "var(--color-violet)",
            boxShadow: "0 8px 30px var(--color-violet-glow)",
          }}
        >
          <Mail size={14} /> Lets Discuss ! <ArrowRight size={14} />
        </a>

        <div className="flex justify-center gap-4 flex-wrap">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full no-underline transition-all duration-200 hover:scale-[1.05] hover:-translate-y-1 hover:shadow-xl"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 11,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: isDark ? "#7a768e" : "#6b7280",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color =
                  "var(--color-violet)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(124,92,252,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = isDark
                  ? "#7a768e"
                  : "#6b7280";
                (e.currentTarget as HTMLElement).style.borderColor = isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.08)";
              }}
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>

        <div className="mt-16 relative flex items-center justify-center">
          <div
            className="relative overflow-hidden rounded-full px-4 py-2 text-center transition-all duration-300"
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: 10,
              letterSpacing: 3,
              color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.35)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              boxShadow: footerGlow.active ? "0 0 18px rgba(124,92,252,0.25)" : "none",
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setFooterGlow({ x, y, active: true });
            }}
            onMouseEnter={() => setFooterGlow((prev) => ({ ...prev, active: true }))}
            onMouseLeave={() => setFooterGlow((prev) => ({ ...prev, active: false }))}
          >
            {/* <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: footerGlow.active ? 1 : 0,
                background: `radial-gradient(180px circle at ${footerGlow.x}% ${footerGlow.y}%, rgba(124,92,252,0.28), transparent 60%)`,
              }}
            /> */}
            {/* <span className="relative z-[1]">© 2026 AYUSH RAJ · THE DATA DOESN&apos;T LIE</span> */}
          </div>
          <button
            type="button"
            className="dont-touch-btn absolute bottom-0 left-1/2 -translate-x-1/2"
            onClick={onTriggerMeltdown}
            disabled={isMeltdown}
          >
            <span>Don&apos;t Touch</span>
          </button>
        </div>
      </ScrollReveal>
    </footer>
  );
}
