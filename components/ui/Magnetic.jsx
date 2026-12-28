"use client";

import { useRef } from "react";

export default function Magnetic({
  children,
  strength = 0.2,
  maxOffset = 6,
  className = "",
}) {
  const ref = useRef(null);

  const isEnabled = () => {
    if (typeof window === "undefined") return false;
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return canHover && !reducedMotion;
  };

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  const handleMouseMove = (event) => {
    const el = ref.current;
    if (!el) return;
    if (!isEnabled()) {
      reset();
      return;
    }

    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;

    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, dx));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, dy));

    el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      className={`inline-flex transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
}
