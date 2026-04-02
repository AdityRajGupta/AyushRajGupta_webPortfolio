"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { personalInfo } from "@/data/resume";

const navLinks = [
  { href: "#education", label: "Education" },
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export default function Navbar({ visible }: { visible: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [clock, setClock] = useState("");
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          <div className="fixed top-1 md:top-5 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-1.5 w-[92vw] md:w-auto justify-center">
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`flex items-center rounded-full transition-all duration-300 w-full md:w-auto ${
              scrolled ? "shadow-2xl" : ""
            }`}
              style={{
                background: scrolled
                  ? isDark
                    ? "rgba(6,6,18,0.92)"
                    : "rgba(248,247,244,0.94)"
                  : isDark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(255,255,255,0.7)",
                backdropFilter: scrolled ? "blur(28px)" : "blur(20px)",
                WebkitBackdropFilter: scrolled ? "blur(28px)" : "blur(20px)",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                padding: "6px 8px 6px 10px",
              }}
          >
            <a
              href="#"
              className="text-[11px] md:text-base font-extrabold no-underline pr-3 md:pr-6 inline-flex items-center gap-1.5 md:gap-2"
              style={{
                color: isDark ? "#eeeaff" : "#1a1a2e",
                letterSpacing: -0.5,
                borderRight: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              }}
            >
              <Image src="/logo.svg" alt="Ayush Portfolio Logo" width={14} height={14} />
              ARG<sup style={{ color: "var(--color-violet)" }}>✦</sup>
            </a>

            <div className="flex md:hidden items-center gap-1 pl-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-1.5 py-1 rounded-md text-[7px] uppercase tracking-[0.7px] no-underline"
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    color: isDark ? "#7a768e" : "#6b7280",
                    background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <span
                className="px-1.5 py-1 rounded-md text-[7px] tracking-[0.7px]"
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  color: isDark ? "#eeeaff" : "#1a1a2e",
                  background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
                }}
              >
                {clock}
              </span>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1 pl-3">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-[10px] uppercase tracking-[1.5px] no-underline px-4 py-[7px] rounded-full transition-all duration-200 hover:bg-white/[0.06]"
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    color: isDark ? "#7a768e" : "#6b7280",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = isDark ? "#eeeaff" : "#1a1a2e";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color = isDark ? "#7a768e" : "#6b7280";
                  }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="text-[10px] uppercase tracking-[1.5px] no-underline px-5 py-2 rounded-full transition-all duration-200 ml-1 whitespace-nowrap shrink-0"
                whileHover={{ y: -1, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  background: "var(--color-violet)",
                  color: "#fff",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = "var(--color-violet-light)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = "var(--color-violet)";
                }}
              >
                Let&apos;s Connect
              </motion.a>
            </div>

            <div className="flex md:hidden items-center pl-3 ml-auto">
              <button
                onClick={toggleTheme}
                className="p-1.5 rounded-full"
                style={{ color: isDark ? "#eeeaff" : "#1a1a2e" }}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={12} /> : <Moon size={12} />}
              </button>
            </div>
          </motion.nav>

          <div className="hidden md:flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.05 }}
              className="px-4 py-2 rounded-full"
              style={{
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                fontFamily: "var(--font-dm-mono)",
                fontSize: 10,
                letterSpacing: 1.6,
                color: isDark ? "#eeeaff" : "#1a1a2e",
                minWidth: 94,
                textAlign: "center",
              }}
              aria-label="Live clock"
            >
              {clock}
            </motion.div>

            {/* Theme toggle outside nav box */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
              className="p-1 rounded-full"
              style={{
                border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                background: isDark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <motion.button
                onClick={toggleTheme}
                className="p-2 rounded-full transition-all duration-200 hover:bg-white/[0.06]"
                style={{ color: isDark ? "#7a768e" : "#6b7280" }}
                aria-label="Toggle theme"
                whileHover={{ rotate: isDark ? -10 : 10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isDark ? <Sun size={14} /> : <Moon size={14} />}
              </motion.button>
            </motion.div>
          </div>
          </div>

          
        </>
      )}
    </AnimatePresence>
  );
}

/* Mobile Menu Overlay - rendered separately */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center"
          style={{
            background: isDark ? "rgba(4,4,14,0.95)" : "rgba(248,247,244,0.95)",
            backdropFilter: "blur(20px)",
          }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="flex flex-col items-center gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-2xl font-bold no-underline"
                style={{ color: isDark ? "#eeeaff" : "#1a1a2e" }}
                onClick={onClose}
              >
                {link.label}
              </motion.a>
            ))}
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-sm uppercase tracking-widest no-underline px-8 py-3 rounded-full mt-4"
              style={{
                fontFamily: "var(--font-dm-mono)",
                background: "var(--color-violet)",
                color: "#fff",
              }}
              onClick={onClose}
            >
              Hire Me
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
