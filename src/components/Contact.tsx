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

export default function Contact({
  onTriggerMeltdown,
  isMeltdown,
}: {
  onTriggerMeltdown: () => void;
  isMeltdown: boolean;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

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
    <footer className="px-[5%] md:px-[10%] pt-10 md:pt-24 pb-20 md:pb-16 text-center relative z-[1]" id="contact">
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
          className="relative mb-2.5 md:mb-4 text-center"
          style={{
            fontSize: "clamp(22px, 7vw, 72px)",
            fontWeight: 900,
            letterSpacing: -1.2,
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
          className="mb-6 md:mb-12"
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: 8,
            letterSpacing: 1.1,
            color: isDark ? "#7a768e" : "#6b7280",
          }}
        >
          Oracle · Backend Dev · Bengaluru 
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-flex items-center gap-1.5 px-4 md:px-8 py-2.5 md:py-4 rounded-full text-white text-[8px] md:text-[11px] uppercase tracking-[1px] md:tracking-[2px] no-underline transition-all duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:shadow-xl mb-6 md:mb-14"
          style={{
            fontFamily: "var(--font-dm-mono)",
            background: "var(--color-violet)",
            boxShadow: "0 8px 30px var(--color-violet-glow)",
          }}
        >
          <Mail size={14} /> Lets Discuss ! <ArrowRight size={14} />
        </a>

        <div className="flex justify-center gap-1.5 md:gap-4 flex-wrap">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full no-underline transition-all duration-200 hover:scale-[1.05] hover:-translate-y-1 hover:shadow-xl"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: 7.5,
                letterSpacing: 1,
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

        <div className="mt-10 md:mt-16 relative flex items-center justify-center">
          <button
            type="button"
            className="dont-touch-btn"
            onClick={onTriggerMeltdown}
            onTouchStart={(e) => e.preventDefault()}
            onTouchEnd={(e) => {
              e.preventDefault();
              onTriggerMeltdown();
            }}
            disabled={isMeltdown}
          >
            <span>Don&apos;t Touch</span>
          </button>
        </div>
      </ScrollReveal>
    </footer>
  );
}
