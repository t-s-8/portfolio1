"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [phase, setPhase] = useState("visible");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const immediate = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(immediate);
    }

    const fadeTimer = setTimeout(() => setPhase("fading"), 350);
    const doneTimer = setTimeout(() => setPhase("done"), 680);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      data-loader-overlay="true"
      aria-hidden="true"
      className={`
        fixed inset-0 z-[1000]
        flex items-center justify-center
        bg-ink-950 pointer-events-none
        ${phase === "fading" ? "opacity-0" : "opacity-100"}
      `}
      style={{
        transition: "opacity 300ms var(--ease-out)",
      }}
    >
      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-36 w-56 rounded-full blur-[48px]"
          style={{ background: "rgba(210, 96, 58, 0.18)" }}
        />
        <span
          className="relative font-display text-3xl sm:text-4xl text-paper tracking-[-0.015em]"
          style={{ textShadow: "0 0 80px rgba(210, 96, 58, 0.18)" }}
        >
          Tushar Salampuria
        </span>
      </div>
    </div>
  );
}
