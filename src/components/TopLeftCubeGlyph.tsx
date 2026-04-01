"use client";

import { useEffect, useRef, useState } from "react";

export default function TopLeftCubeGlyph() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const [runaway, setRunaway] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const triggerRunaway = () => {
    if (runaway) return;
    setRunaway(true);
    timeoutRef.current = window.setTimeout(() => setRunaway(false), 7800);
  };

  return (
    <div
      ref={rootRef}
      className={`fixed top-4 left-4 z-[980] hidden md:block top-left-cube ${runaway ? "runaway" : ""}`}
      onMouseEnter={triggerRunaway}
      onTouchStart={triggerRunaway}
    >
      <svg width="74" height="74" viewBox="0 0 512 512" fill="none" overflow="hidden" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(114 118) scale(1.1)" className="top-left-cube-spin">
          <use href="#cubeGlyph" strokeWidth="2" opacity="0.24">
            <animate
              attributeName="stroke"
              dur="6s"
              repeatCount="indefinite"
              values="#f7f7f7;#e8e8e8;#f0f0f0;#f9f9f9;#efefef;#e6e6e6;#f7f7f7"
            />
          </use>
          <use href="#cubeGlyph" strokeWidth="2">
            <animate
              attributeName="stroke"
              dur="6s"
              repeatCount="indefinite"
              values="#ffffff;#f2f2f2;#e9e9e9;#ffffff;#f3f3f3;#ededed;#ffffff"
            />
          </use>
        </g>

        <defs>
          <g id="cubeGlyph">
            <use href="#cube_outline_g" strokeLinejoin="round" strokeWidth="16" fill="url(#starsGlyph)" />
            <use href="#cube_base_g" strokeWidth=".5" />
            <use href="#cube_outline_g" strokeLinejoin="round" strokeWidth="6" stroke="#f2f2f2" />
          </g>

          <g id="cube_outline_g">
            <path>
              <animate
                attributeName="d"
                dur="1.5s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;0.5;1"
                keySplines="0.8 0.2 0.6 0.9;0.8 0.2 0.6 0.9;0.8 0.2 0.6 0.9"
                values="M10 64 L128 0 L246 64 L246 192 L128 256 L10 192Z;M40 20 L216 20 L216 108 L216 236 L40 236 L40 172Z;M216 20 L40 20 L40 108 L40 236 L216 236 L216 172Z;M246 64 L128 0 L10 64 L10 192 L128 256 L246 192Z"
              />
            </path>
          </g>

          <g id="cube_base_g">
            <path fill="#fff1">
              <animate
                attributeName="d"
                dur="1.5s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.8 0.2 0.6 0.9;0.8 0.2 0.6 0.9"
                values="M10 64 L128 0 L246 64 L128 128Z;M40 20 L216 20 L216 108 L40 108Z;M128 0 L246 64 L128 128 L10 64Z"
              />
            </path>
            <path>
              <animate
                attributeName="d"
                dur="1.5s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;0.5;1"
                keySplines="0.8 0.2 0.6 0.9;0.8 0.2 0.6 0.9;0.8 0.2 0.6 0.9"
                values="M10 64 L128 128 L128 256 L10 192Z;M40 20 L40 108 L40 236 L40 172Z;M216 20 L216 108 L216 236 L216 172Z;M246 64 L128 128 L128 256 L246 192Z"
              />
              <animate attributeName="fill" dur="1.5s" repeatCount="indefinite" keyTimes="0;0.5;0.5;1" values="#fff0;#fff0;#fff2;#fff2" />
            </path>
            <path fill="#407080">
              <animate
                attributeName="d"
                dur="1.5s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.8 0.2 0.6 0.9;0.8 0.2 0.6 0.9"
                values="M246 64 L128 128 L128 256 L246 192Z;M216 108 L40 108 L40 236 L216 236Z;M128 128 L10 64 L10 192 L128 256Z"
              />
              <animate attributeName="fill" dur="1.5s" repeatCount="indefinite" keyTimes="0;0.5;1" values="#fff2;#fff1;#fff0" />
            </path>
          </g>

          <linearGradient id="skyGlyph" gradientTransform="rotate(90)">
            <stop offset="0.5" stopColor="#f8f8f8" />
            <stop offset="1" stopColor="#dbdbdb" />
          </linearGradient>

          <pattern
            id="starsGlyph"
            x="0"
            y="0"
            width="50%"
            height="50%"
            patternUnits="userSpaceOnUse"
            patternContentUnits="userSpaceOnUse"
          >
            <rect width="256" height="256" fill="url(#skyGlyph)" />
            <circle cx="28" cy="34" r="1.6" fill="#ffffff" />
            <circle cx="80" cy="90" r="1.2" fill="#d8d8d8" />
            <circle cx="196" cy="52" r="1.3" fill="#ececec" />
            <circle cx="156" cy="128" r="1.1" fill="#d2d2d2" />
            <circle cx="98" cy="162" r="1.4" fill="#ffffff" />
            <circle cx="214" cy="208" r="1.2" fill="#ececec" />
          </pattern>
        </defs>
      </svg>
    </div>
  );
}
