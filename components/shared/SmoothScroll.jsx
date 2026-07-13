"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple-style premium smooth curve
      smoothWheel: true,
      syncTouch: false, // Preserve native acceleration on touch devices for fluid performance
    });

    lenisRef.current = lenis;

    // Connect Lenis scroll callback to GSAP ScrollTrigger updates
    lenis.on("scroll", ScrollTrigger.update);

    // Hook Lenis animation loop into GSAP ticker
    const updateGsap = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateGsap);

    // Disable GSAP lag smoothing to maintain lock-step synchronization with scroll frames
    gsap.ticker.lagSmoothing(0);

    // Handle initial layout shifts (important for accurate ScrollTrigger calculations)
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    resizeObserver.observe(document.body);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateGsap);
      resizeObserver.disconnect();
      ScrollTrigger.killAll();
    };
  }, []);

  return <>{children}</>;
}
