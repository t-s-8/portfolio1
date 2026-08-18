"use client";

import { motion } from "framer-motion";

import BackgroundGlow from "../background/BackgroundGlow";
import GridBackground from "../background/GridBackground";

import HeroText from "./HeroText";
import PortraitCard from "./PortraitCard";
import ScrollIndicator from "./ScrollIndicator";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center py-20 lg:py-0 items-center overflow-hidden bg-black"
    >
      {/* Background */}
      <BackgroundGlow />
      <GridBackground />

      {/* Ambient Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[180px]" />

      {/* Hero Content */}
      <div
        className="
          relative z-10
          mx-auto
          grid
          w-full
          max-w-7xl
          grid-cols-1
          lg:grid-cols-12
          gap-8
          lg:gap-12
          items-center
          px-6
          sm:px-8
          md:px-10
          lg:px-12
        "
      >
        {/* Left / HeroText */}
        <motion.div
          initial={{
            opacity: 0,
            x: -40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
          className="order-1 lg:col-span-7 w-full"
        >
          <HeroText />
        </motion.div>

        {/* Right / PortraitCard */}
        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: {
              duration: 0.9,
            },
            x: {
              duration: 0.9,
            },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="order-2 lg:col-span-5 flex justify-center w-full"
        >
          <PortraitCard />
        </motion.div>
      </div>
    </section>
  );
}