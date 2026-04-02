"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import NebulaBackground from "@/components/NebulaBackground";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Volunteering from "@/components/Volunteering";
import Contact from "@/components/Contact";
import TopLeftCubeGlyph from "@/components/TopLeftCubeGlyph";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [isMeltdown, setIsMeltdown] = useState(false);
  const [showReloadPrompt, setShowReloadPrompt] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const triggerMeltdown = () => {
    if (isMeltdown) return;
    setIsMeltdown(true);
    setShowReloadPrompt(false);
    window.setTimeout(() => setShowReloadPrompt(true), 14600);
  };

  if (!mounted) {
    return <div className="min-h-screen" />;
  }

  return (
    <div className={isMeltdown ? "meltdown-active" : ""}>
      <Loader onComplete={() => setLoaderDone(true)} />
      <div className="meltdown-nebula-wrap">
        <NebulaBackground />
      </div>
      <TopLeftCubeGlyph />
      <Navbar visible={loaderDone} />
      {isMeltdown && <div className="glitch-overlay" />}
      {showReloadPrompt && (
        <div className="meltdown-reload-wrap">
          <button type="button" className="meltdown-reload-btn" onClick={() => window.location.reload()}>
            Reload Site
          </button>
        </div>
      )}

      <main className={isMeltdown ? "meltdown" : ""}>
        <Hero />
        <Stats />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <About />
        <Volunteering />
        <Contact onTriggerMeltdown={triggerMeltdown} isMeltdown={isMeltdown} />
      </main>
    </div>
  );
}
