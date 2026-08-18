"use client";

import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function HeroText() {
  return (
    <div className="w-full max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">

      {/* Label */}

      <div className="mb-6 sm:mb-8 flex items-center justify-center gap-3 xs:gap-4 lg:justify-start">
        <div className="hidden xs:block h-px w-12 sm:w-16 bg-blue-500"></div>

        <p className="text-[10px] xs:text-xs font-medium uppercase tracking-[0.25em] xs:tracking-[0.45em] text-blue-400">
          FULL STACK DEVELOPER • CSE STUDENT
        </p>
      </div>

      {/* Heading */}

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col font-bold tracking-tight text-white select-none"
      >
        <span className="block text-[clamp(2.5rem,6.5vw,5.5rem)] leading-none whitespace-nowrap">
          TUSHAR
        </span>

        <span className="block text-[clamp(2.5rem,6.5vw,5.5rem)] leading-none whitespace-nowrap bg-gradient-to-r from-white via-white/90 to-blue-400 bg-clip-text text-transparent">
          SALAMPURIA
        </span>
      </motion.h1>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.15,
        }}
        className="mt-6 sm:mt-8 max-w-lg mx-auto lg:mx-0 text-sm xs:text-base leading-7 xs:leading-8 text-zinc-400 sm:text-lg"
      >
        Computer Science student at{" "}
        <span className="font-medium text-white">
          Manipal University Jaipur
        </span>{" "}
        passionate about building AI-powered applications, full-stack products,
        and modern digital experiences. I enjoy transforming ideas into
        intuitive software through thoughtful design and clean engineering.
      </motion.p>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.3,
        }}
        className="
          mt-10 sm:mt-12
          flex
          flex-col
          items-stretch
          xs:items-center
          sm:flex-row
          sm:justify-center
          lg:justify-start
          gap-4
          w-full
        "
      >
        <Button href="#projects">
          Explore My Work →
        </Button>

        <Button
          href="/resume.pdf"
          variant="secondary"
        >
          Download CV
        </Button>
      </motion.div>

    </div>
  );
}