"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateGsap = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateGsap);
    gsap.ticker.lagSmoothing(0);

    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(document.body);

    const handleAnchorClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest?.('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const moveFocus = (el) => {
        if (!el) return;
        const hadTabIndex = el.hasAttribute("tabindex");
        if (!hadTabIndex) {
          el.setAttribute("tabindex", "-1");
          el.addEventListener("blur", () => el.removeAttribute("tabindex"), { once: true });
        }
        el.focus({ preventScroll: true });
      };

      if (href === "#top" || href === "#") {
        event.preventDefault();
        const topTarget = document.getElementById("top") || document.body;
        lenis.scrollTo(0, {
          duration: 0.45,
          onComplete: () => moveFocus(topTarget),
        });
        window.history.pushState(null, "", href === "#top" ? "#top" : window.location.pathname + window.location.search);
        return;
      }

      let target = null;
      try {
        target = document.querySelector(href);
      } catch {
        return;
      }
      if (!target) return;

      event.preventDefault();
      const navBottom = document.querySelector("nav")?.getBoundingClientRect().bottom ?? 72;
      lenis.scrollTo(target, {
        offset: -(navBottom + 4),
        duration: 0.45,
        onComplete: () => moveFocus(target),
      });
      window.history.pushState(null, "", href);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(updateGsap);
      resizeObserver.disconnect();
    };
  }, []);

  return <>{children}</>;
}
