"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";

export default function ProjectShowcase({
  title,
  subtitle,
  description,
  features,
  tech,
  image,
  github,
  live,
  reverse,
}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      // Image Parallax scroll-tied translation
      gsap.fromTo(
        imageRef.current,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Text content staggered fade-in reveal
      const children = contentRef.current.children;
      gsap.fromTo(
        children,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="min-w-0 w-full"
    >
      <GlassCard className="overflow-hidden min-w-0">

        <div
          ref={containerRef}
          className={`grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-12 w-full min-w-0 ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Image */}

          <div className="relative aspect-video w-full min-h-[240px] sm:min-h-[320px] lg:min-h-[440px] overflow-hidden">
            <div
              ref={imageRef}
              className="absolute inset-0 h-[120%] w-full -top-[10%]"
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Content */}

          <div 
            ref={contentRef}
            className="flex flex-col justify-center p-6 sm:p-10 lg:p-14 min-w-0"
          >

            <p className="text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] text-blue-400 opacity-0">
              {subtitle}
            </p>

            <h3 className="mt-3 sm:mt-5 text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight opacity-0 break-words">
              {title}
            </h3>

            <p className="mt-4 sm:mt-6 text-sm sm:text-base leading-relaxed sm:leading-8 text-zinc-400 opacity-0 break-words">
              {description}
            </p>

            {/* Features */}

            <div className="mt-6 sm:mt-8 space-y-2.5 sm:space-y-3.5 opacity-0 min-w-0">

              {features?.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-zinc-300 text-sm sm:text-base min-w-0"
                >
                  <span className="h-2 w-2 rounded-full bg-blue-400 flex-shrink-0" />

                  <span className="break-words">{feature}</span>
                </div>
              ))}

            </div>

            {/* Tech Stack */}

            <div className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-2.5 opacity-0 min-w-0">

              {tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs sm:text-sm text-blue-300 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}

            </div>

            {/* Buttons */}

            <div className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-4 w-full opacity-0">

              {live && live !== "#" && (
                <Button href={live}>
                  Live Demo →
                </Button>
              )}

              <Button
                href={github}
                variant="secondary"
              >
                GitHub
              </Button>

            </div>

          </div>
        </div>

      </GlassCard>
    </motion.div>
  );
}