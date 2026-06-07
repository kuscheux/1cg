"use client";

import { useEffect, useState } from "react";

export function LogoIntro() {
  const [svg, setSvg] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    const timer = window.setTimeout(() => setDone(true), 1500);

    fetch("/logo/1cg-line.svg")
      .then((response) => response.text())
      .then((markup) => {
        if (mounted) setSvg(markup);
      })
      .catch(() => {
        if (mounted) setSvg("");
      });

    return () => {
      mounted = false;
      window.clearTimeout(timer);
    };
  }, []);

  if (done) return null;

  return (
    <div className="logo-intro" aria-hidden="true">
      <style>{`
        .logo-intro {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: grid;
          place-items: center;
          background: #050506;
          pointer-events: none;
          animation: logo-intro-out 420ms ease 980ms forwards;
        }
        .logo-intro-mark {
          position: relative;
          width: min(36vw, 360px);
          opacity: 0;
          animation: logo-mark-in 160ms ease-out forwards;
        }
        .logo-intro-mark .logo-fill,
        .logo-intro-mark .logo-trace {
          display: block;
        }
        .logo-intro-mark .logo-fill {
          opacity: 0;
          animation: logo-fill-in 260ms ease-out 720ms forwards;
        }
        .logo-intro-mark .logo-trace {
          position: absolute;
          inset: 0;
          animation: logo-trace-out 220ms ease-out 820ms forwards;
        }
        .logo-intro-mark svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
        }
        .logo-intro-mark .logo-fill svg path {
          fill: white !important;
          fill-opacity: 1 !important;
          stroke: none !important;
        }
        .logo-intro-mark .logo-fill svg clipPath path {
          fill: initial !important;
        }
        .logo-intro-mark .logo-trace svg > path,
        .logo-intro-mark .logo-trace svg > g path {
          fill: transparent !important;
          stroke: rgba(255, 255, 255, 0.96);
          stroke-width: 6;
          stroke-linejoin: round;
          stroke-linecap: round;
          stroke-dasharray: 1800;
          stroke-dashoffset: 1800;
          animation: logo-path-draw 700ms cubic-bezier(0.22, 1, 0.36, 1) 60ms forwards;
        }
        @keyframes logo-mark-in { to { opacity: 1; } }
        @keyframes logo-path-draw { to { stroke-dashoffset: 0; } }
        @keyframes logo-fill-in { to { opacity: 1; } }
        @keyframes logo-trace-out { to { opacity: 0; } }
        @keyframes logo-intro-out { to { opacity: 0; visibility: hidden; } }
      `}</style>
      <div className="logo-intro-mark">
        <div className="logo-fill" dangerouslySetInnerHTML={{ __html: svg }} />
        <div className="logo-trace" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
    </div>
  );
}
