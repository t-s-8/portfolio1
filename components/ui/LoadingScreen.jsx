"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Lock scroll on mount
    document.body.style.overflow = "hidden";

    // Progressive counter animation
    const duration = 1600; // 1.6s loading time
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const t = stepCount / steps;
      // Exponential out easing for progress numbers speed
      const easedProgress = Math.round((1 - Math.pow(2, -10 * t)) * 100);

      setProgress(Math.min(easedProgress, 100));

      if (stepCount >= steps) {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => {
          setIsLoaded(true);
          // Unlock scroll on completion
          document.body.style.overflow = "";
        }, 300); // Brief pause at 100%
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            opacity: 0,
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }, // Apple-inspired slide exit
          }}
          className="
            fixed inset-0 z-[1000]
            flex flex-col items-center justify-center
            bg-[#030303] text-white
          "
        >
          {/* Logo Container */}
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
                transition: { duration: 1.2, ease: "easeOut" },
              }}
              className="
                flex h-20 w-20 items-center justify-center
                rounded-full
                border border-blue-500/20
                bg-gradient-to-br
                from-blue-500/10
                to-transparent
                text-2xl font-bold
                tracking-wider
                shadow-[0_0_80px_rgba(59,130,246,0.15)]
              "
            >
              TS
            </motion.div>

            {/* Sub Text / Progress Indicator */}
            <div className="overflow-hidden h-10 w-40 flex items-center justify-center">
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{
                  y: 0,
                  opacity: 1,
                  transition: { delay: 0.2, duration: 0.8 },
                }}
                className="text-sm font-medium tracking-[0.25em] text-zinc-500"
              >
                {progress}%
              </motion.span>
            </div>
          </div>

          {/* Bottom progress bar tracking the progress state */}
          <div 
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
