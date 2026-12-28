"use client";

import { useRef } from "react";
import Image from "next/image";
import { profile } from "@/data/profile";

export default function PortraitCard() {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const reflectionRef = useRef(null);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x - rect.width / 2) / rect.width) * 12;
    const rotateX = -((y - rect.height / 2) / rect.height) * 12;

    const lightX = (x / rect.width) * 100;
    const lightY = (y / rect.height) * 100;

    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }

    if (glowRef.current) {
      glowRef.current.style.transform = `translate3d(${rotateY * 2}px, ${rotateX * 2}px, 0)`;
    }

    if (reflectionRef.current) {
      reflectionRef.current.style.background = `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(255,255,255,0.22), transparent 35%)`;
    }
  };

  const handlePointerLeave = () => {
    if (prefersReducedMotion()) return;

    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1600px) rotateX(0deg) rotateY(0deg) scale(1)";
    }

    if (glowRef.current) {
      glowRef.current.style.transform = "translate3d(0px, 0px, 0px)";
    }

    if (reflectionRef.current) {
      reflectionRef.current.style.background =
        "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.22), transparent 35%)";
    }
  };

  return (
    <div
      className="relative max-w-full"
      style={{
        width:
          "min(100%, calc(min(520px, calc(100svh - var(--nav-safe, 96px) - 64px)) * 0.75))",
        aspectRatio: "3 / 4",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={cardRef}
        className="relative h-full w-full transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{
          transform: "perspective(1600px) rotateX(0deg) rotateY(0deg)",
        }}
      >
        {/* Glow #3: Portrait tilt glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 rounded-[50px] blur-[90px] transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(229, 138, 99, 0.18), rgba(224, 168, 104, 0.10), transparent)",
          }}
        />

        {/* Framed portrait plate */}
        <div className="relative h-full w-full overflow-hidden rounded-[12px] border border-line bg-ink-850">
          <Image
            src={profile.portrait}
            alt={profile.name}
            fill
            priority
            sizes="(max-width: 1023px) 350px, 390px"
            className="object-cover object-top"
          />

          {/* Subtle grounding scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/35 via-transparent to-transparent"
          />

          {/* Glow #4: Portrait cursor reflection */}
          <div
            ref={reflectionRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.22), transparent 35%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
