"use client";

import { motion } from "framer-motion";
import GlassCard from "../ui/GlassCard";

export default function SpecCard({
  title,
  description,
  items,
}) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.01,
      }}
      transition={{
        duration: 0.35,
      }}
      className="min-w-0 h-full"
    >
      <GlassCard className="h-full p-5 sm:p-7 min-w-0">

        <p className="text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] text-blue-400 font-medium">
          {title}
        </p>

        {description && (
          <p className="mt-3 text-xs sm:text-sm text-zinc-400 break-words">
            {description}
          </p>
        )}

        <div className="mt-5 sm:mt-8 space-y-2.5 sm:space-y-3.5 min-w-0">

          {items.map((item) => (
            <div
              key={item}
              className="border-b border-white/10 pb-2.5 sm:pb-3 text-sm sm:text-base text-zinc-200 break-words min-w-0"
            >
              {item}
            </div>
          ))}

        </div>

      </GlassCard>
    </motion.div>
  );
}