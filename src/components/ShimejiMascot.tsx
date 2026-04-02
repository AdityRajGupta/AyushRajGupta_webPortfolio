"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Msg = { who: "user" | "bot"; text: string };

const MOBILE_BREAKPOINT = 768;

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default function ShimejiMascot() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const moveTimerRef = useRef<number | null>(null);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  const posRef = useRef({
    x: 0,
    y: 0,
    fromX: 0,
    fromY: 0,
    toX: 0,
    toY: 0,
    moving: false,
    moveStart: 0,
    moveDuration: 2200,
    jumpStart: 0,
    jumpDuration: 620,
    jumping: false,
    jumpOffset: 0,
    tiltX: 0,
    tiltY: 0,
    followX: 0,
    followY: 0,
  });

  const botReply = (q: string) => {
    const s = q.toLowerCase();
    if (s.includes("who are you")) return "I'm Ayush, a developer.";
    if (s.includes("projects")) return "Check out my portfolio section!";
    return "That's interesting 👀";
  };

  const bounds = () => {
    const el = stageRef.current;
    const margin = 12;
    const w = el?.offsetWidth ?? 96;
    const h = el?.offsetHeight ?? 96;
    return {
      minX: margin,
      minY: margin,
      maxX: window.innerWidth - w - margin,
      maxY: window.innerHeight - h - margin,
    };
  };

  const applyTransform = () => {
    const el = stageRef.current;
    if (!el) return;
    const p = posRef.current;
    el.style.transform = `translate3d(${p.x + p.followX}px, ${p.y + p.followY - p.jumpOffset}px, 0)`;
    el.style.setProperty("--tilt-x", `${p.tiltX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${p.tiltY.toFixed(2)}deg`);
  };

  const scheduleMove = () => {
    if (isMobile) return;
    if (moveTimerRef.current) window.clearTimeout(moveTimerRef.current);
    const delay = 3000 + Math.random() * 2000;
    moveTimerRef.current = window.setTimeout(() => {
      const p = posRef.current;
      const b = bounds();
      p.fromX = p.x;
      p.fromY = p.y;
      p.toX = b.minX + Math.random() * Math.max(1, b.maxX - b.minX);
      p.toY = b.minY + Math.random() * Math.max(1, b.maxY - b.minY);
      p.moveStart = performance.now();
      p.moveDuration = 2000 + Math.random() * 1000;
      p.moving = true;
      if (Math.random() < 0.26) {
        p.jumping = true;
        p.jumpStart = performance.now();
        p.jumpDuration = 560 + Math.random() * 180;
      }
      scheduleMove();
    }, delay);
  };

  useEffect(() => {
    const setup = () => {
      const mobile = window.innerWidth < MOBILE_BREAKPOINT;
      setIsMobile(mobile);
      const b = bounds();
      const p = posRef.current;
      if (p.x === 0 && p.y === 0) {
        p.x = b.maxX;
        p.y = b.maxY;
      } else {
        p.x = clamp(p.x, b.minX, b.maxX);
        p.y = clamp(p.y, b.minY, b.maxY);
      }
      p.toX = p.x;
      p.toY = p.y;
      applyTransform();
      if (!mobile) scheduleMove();
      else if (moveTimerRef.current) window.clearTimeout(moveTimerRef.current);
    };

    setup();

    const onResize = () => setup();

    const onMouseMove = (e: MouseEvent) => {
      if (isMobile || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const p = posRef.current;
      if (dist <= 150) {
        p.followX = clamp(dx * 0.08, -12, 12);
        p.followY = clamp(dy * 0.08, -12, 12);
      }
      const nx = clamp(dx / (rect.width / 2), -1, 1);
      const ny = clamp(dy / (rect.height / 2), -1, 1);
      p.tiltY = nx * 5;
      p.tiltX = -ny * 4;
    };

    const loop = (now: number) => {
      const p = posRef.current;
      if (p.moving) {
        const t = clamp((now - p.moveStart) / p.moveDuration, 0, 1);
        const k = easeInOutCubic(t);
        p.x = p.fromX + (p.toX - p.fromX) * k;
        p.y = p.fromY + (p.toY - p.fromY) * k;
        if (t >= 1) p.moving = false;
      }
      if (p.jumping) {
        const t = clamp((now - p.jumpStart) / p.jumpDuration, 0, 1);
        p.jumpOffset = Math.sin(Math.PI * t) * 26;
        if (t >= 1) {
          p.jumpOffset = 0;
          p.jumping = false;
        }
      }
      p.followX += (0 - p.followX) * 0.12;
      p.followY += (0 - p.followY) * 0.12;
      applyTransform();
      frameRef.current = requestAnimationFrame(loop);
    };

    frameRef.current = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (moveTimerRef.current) window.clearTimeout(moveTimerRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [isMobile]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { who: "user", text }]);
    setInput("");
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { who: "bot", text: botReply(text) }]);
    }, 260);
  };

  const rendered = useMemo(() => {
    if (messages.length) return messages;
    return [{ who: "bot", text: "Hey! I’m AyushBot. Ask me anything." }] as Msg[];
  }, [messages]);

  return (
    <div ref={rootRef} className="shimeji-root" aria-live="polite">
      <div ref={stageRef} className="shimeji-stage">
        <button
          type="button"
          className="shimeji-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle AyushBot chat"
        >
          <span className="shimeji-tooltip">Talk to me 👋</span>
          <img src="/ayush.png" alt="Ayush mascot" className="shimeji-img" draggable={false} />
          <span className="shimeji-shadow" aria-hidden="true" />
        </button>

        <section className={`shimeji-chat ${open ? "open" : ""}`} aria-hidden={!open}>
          <header className="shimeji-chat-head">
            <span>AyushBot 🤖</span>
            <button type="button" className="shimeji-chat-close" onClick={() => setOpen(false)}>
              ×
            </button>
          </header>
          <div className="shimeji-chat-body">
            {rendered.map((m, i) => (
              <div key={`${m.who}-${i}`} className={`shimeji-msg ${m.who}`}>
                {m.text}
              </div>
            ))}
          </div>
          <form className="shimeji-chat-input" onSubmit={onSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
            />
            <button type="submit">Send</button>
          </form>
        </section>
      </div>
    </div>
  );
}
