"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: "work", label: "Work", href: "#work" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const navRef = useRef(null);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 720) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 100) {
        setActiveId("");
        return;
      }

      if (window.innerHeight + scrollY >= docHeight - 40) {
        setActiveId("contact");
        return;
      }

      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 96;
      const threshold = navBottom + 120;

      let current = "";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = link.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateActive();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div className="nav-scrim" aria-hidden="true" />

      <nav
        ref={navRef}
        aria-label="Primary"
        className="
          fixed left-1/2 -translate-x-1/2 top-[var(--nav-top)] z-50
          flex items-center justify-between
          h-[var(--nav-h)] w-[min(calc(100%-32px),640px)]
          rounded-full nav-glass
          px-5 sm:px-6
        "
      >
        <a
          href="#top"
          onClick={() => {
            setActiveId("");
            closeMenu();
          }}
          className="font-text font-medium text-[14px] text-paper whitespace-nowrap shrink-0 transition-colors duration-[160ms] hover:text-ember-2"
        >
          Tushar Salampuria
        </a>

        <div className="hidden min-[720px]:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(link.id)}
                className={`
                  inline-flex items-center gap-1.5 whitespace-nowrap
                  font-mono text-[13px]
                  transition-colors duration-[160ms]
                  ${isActive ? "text-paper" : "text-paper-3 hover:text-paper"}
                `}
              >
                <span
                  aria-hidden="true"
                  className={`h-1 w-1 rounded-full bg-ember shrink-0 transition-opacity duration-[160ms] ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-panel"
          className="
            flex min-[720px]:hidden
            min-h-[40px] min-w-[40px]
            items-center justify-center
            rounded-full text-paper
            hover:text-ember-2
            transition-colors duration-[160ms]
            cursor-pointer
          "
        >
          {isOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
        </button>
      </nav>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-ink-950/60 min-[720px]:hidden"
          />
          <div
            id="mobile-nav-panel"
            className="
              fixed left-1/2 -translate-x-1/2 top-[calc(var(--nav-top)+var(--nav-h)+10px)] z-50
              w-[min(calc(100%-32px),640px)]
              rounded-[12px] nav-glass
              p-2 flex flex-col
              min-[720px]:hidden
            "
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setActiveId(link.id);
                    closeMenu();
                  }}
                  className={`
                    flex min-h-[44px] items-center gap-2.5
                    rounded-[8px] px-4
                    font-mono text-[13px] whitespace-nowrap
                    transition-colors duration-[160ms]
                    ${isActive ? "text-paper" : "text-paper-3 hover:text-paper"}
                  `}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1 w-1 rounded-full bg-ember shrink-0 transition-opacity duration-[160ms] ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
