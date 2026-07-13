"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TimelineItem({
  year,
  title,
  description,
  isLast,
}) {
  const containerRef = useRef(null);
  const dotRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: lineRef.current,
              start: "top 70%",
              end: "bottom 70%",
              scrub: true,
            },
          }
        );
      }

      if (dotRef.current) {
        gsap.fromTo(
          dotRef.current,
          { scale: 0.8, opacity: 0.5 },
          {
            scale: 1.25,
            opacity: 1,
            duration: 0.4,
            scrollTrigger: {
              trigger: dotRef.current,
              start: "top 70%",
              toggleActions: "play reverse play reverse",
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{
        opacity: 0,
        x: -40,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
      }}
      className="relative flex gap-4 sm:gap-10"
    >
      {/* Timeline */}

      <div className="flex flex-col items-center">

        {/* Dot */}

        <div ref={dotRef} className="relative origin-center">

          <div className="absolute inset-0 rounded-full bg-blue-500 blur-lg opacity-70" />

          <div className="relative h-5 w-5 rounded-full border-4 border-blue-500 bg-black" />

        </div>

        {/* Line */}

        {!isLast && (
          <div 
            ref={lineRef}
            className="mt-3 h-full w-[2px] bg-gradient-to-b from-blue-500 via-blue-400/40 to-transparent origin-top scale-y-0" 
          />
        )}

      </div>

      {/* Card */}

      <motion.div
        whileHover={{
          y: -6,
        }}
        className="
          mb-10
          sm:mb-16
          w-full
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-6
          sm:p-8
          backdrop-blur-xl
          transition
        "
      >
        <p className="text-xs sm:text-sm font-semibold tracking-[0.35em] text-blue-400">
          {year}
        </p>

        <h3 className="mt-3 sm:mt-4 text-xl xs:text-2xl sm:text-3xl font-semibold text-white">
          {title}
        </h3>

        <p className="mt-3 sm:mt-5 text-sm sm:text-base leading-relaxed sm:leading-8 text-zinc-400">
          {description}
        </p>

      </motion.div>
    </motion.div>
  );
}