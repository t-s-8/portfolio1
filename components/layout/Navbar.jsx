"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Specs", href: "#specs" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const handleNavClick = (name) => {
    setActiveSection(name);
    closeMenu();
  };

  // Prevent background scrolling on mobile when menu is open
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Active section scroll tracking
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      
      // Bottom of page detection for Contact section
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("Contact");
        return;
      }

      const sections = navLinks
        .map((link) => {
          const el = document.querySelector(link.href);
          if (!el) return null;
          return {
            name: link.name,
            top: el.offsetTop,
            bottom: el.offsetTop + el.offsetHeight,
          };
        })
        .filter(Boolean);

      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollPosition >= sections[i].top) {
          setActiveSection(sections[i].name);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="fixed left-1/2 top-6 z-50 -translate-x-1/2 w-full max-w-md md:max-w-fit px-4 flex flex-col gap-3 items-center pointer-events-none">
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
            bg-black/40
            px-4 py-2 sm:px-6 sm:py-2.5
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
            onClick={() => handleNavClick("Home")}
            className="
              flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center
              rounded-full
              border border-blue-500/20
              bg-gradient-to-br
              from-blue-500/20
              to-transparent
              font-bold
              text-white
              text-sm sm:text-base
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              focus-visible:ring-offset-2
              focus-visible:ring-offset-black
            "
          >
            TS
          </motion.a>

          {/* Desktop Links (Visible from md breakpoint upwards) */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.name;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -1 }}
                  onClick={() => handleNavClick(link.name)}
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

          {/* Hamburger Toggle (Visible on screens < md) */}
          <button
            onClick={toggleMenu}
            className="
              flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center
              rounded-full
              border border-white/10
              bg-white/5
              text-zinc-300
              hover:text-white
              hover:bg-white/10
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-500
              md:hidden
              transition-colors
              duration-300
              cursor-pointer
            "
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer & Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden pointer-events-auto -z-10"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="
                w-full
                flex
                flex-col gap-1.5
                rounded-[2rem]
                border border-white/10
                bg-black/85
                p-3.5
                backdrop-blur-3xl
                shadow-[0_20px_80px_rgba(0,0,0,0.7)]
                md:hidden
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
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => handleNavClick(link.name)}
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
                          ? "text-white bg-white/10 pl-7 font-semibold"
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
          </>
        )}
      </AnimatePresence>
    </div>
  );
}