"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Specs", href: "#specifications" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-25% 0px -55% 0px", // Trigger when section is in active view focus area
      threshold: 0.1,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          const link = navLinks.find((l) => l.href === `#${id}`);
          if (link) {
            setActiveSection(link.name);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2 w-full max-w-md px-4 flex flex-col gap-3 items-center pointer-events-none">
      <motion.nav
        initial={{
          opacity: 0,
          y: -40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.9,
          ease: "easeOut",
        }}
        className="w-max max-w-full pointer-events-auto"
      >
        <div
          className="
            flex items-center gap-4 sm:gap-8
            rounded-full
            border border-white/10
            bg-black/35
            px-4 py-2 sm:px-7 sm:py-3
            backdrop-blur-3xl
            shadow-[0_20px_80px_rgba(0,0,0,0.45)]
          "
        >
          {/* Logo */}

          <motion.a
            href="#home"
            aria-label="Tushar Salampuria - Home"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            onClick={closeMenu}
            className="
              flex h-11 w-11 items-center justify-center
              rounded-full
              border border-blue-500/20
              bg-gradient-to-br
              from-blue-500/20
              to-transparent
              font-bold
              text-white
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              focus-visible:ring-offset-2
              focus-visible:ring-offset-black
            "
          >
            TS
          </motion.a>

          {/* Desktop Links (Hidden on Mobile/Tablet) */}

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -1 }}
                  className={`
                    relative
                    rounded-full
                    px-4
                    py-2
                    text-sm
                    font-medium
                    transition-colors
                    duration-300
                    focus-visible:outline-none
                    focus-visible:ring-1
                    focus-visible:ring-blue-500
                    ${isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"}
                  `}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 z-0 rounded-full border border-white/10 bg-white/5"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </motion.a>
              );
            })}
          </div>

          {/* Hamburger Toggle (Visible on Mobile/Tablet) */}

          <button
            onClick={toggleMenu}
            className="
              flex h-11 w-11 items-center justify-center
              rounded-full
              border border-white/10
              bg-white/5
              text-zinc-300
              hover:text-white
              hover:bg-white/10
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              lg:hidden
              transition-colors
              duration-300
              cursor-pointer
            "
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="
              w-full
              flex
              flex-col gap-2
              rounded-[2rem]
              border border-white/10
              bg-black/60
              p-4
              backdrop-blur-2xl
              shadow-[0_20px_80px_rgba(0,0,0,0.6)]
              lg:hidden
              pointer-events-auto
            "
          >
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.name;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={closeMenu}
                  className={`
                    flex w-full items-center justify-between
                    rounded-2xl
                    px-5
                    py-3.5
                    text-base
                    font-medium
                    transition-all
                    duration-300
                    hover:bg-white/5
                    focus-visible:outline-none
                    focus-visible:bg-white/10
                    ${
                      isActive
                        ? "text-white bg-white/5 pl-7"
                        : "text-zinc-400 hover:text-white hover:pl-6"
                    }
                  `}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavMobileIndicator"
                      className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                    />
                  ) : (
                    <span className="text-blue-400 text-xs opacity-30">●</span>
                  )}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}