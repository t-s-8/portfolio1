"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import SpecCard from "./SpecCard";
import specs from "./specsData";

export default function Specifications() {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const cards = containerRef.current.querySelectorAll(".spec-card-wrapper");
      
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section className="bg-black" id="specs">

      <SectionTitle
        eyebrow="SPECIFICATIONS"
        title="Built for modern software."
        description="The technologies I use to design, build and deploy high-quality digital experiences."
      />

      <div 
        ref={containerRef}
        className="mt-14 sm:mt-20 grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 min-w-0"
      >

        {specs.map((spec) => (
          <div key={spec.title} className="spec-card-wrapper opacity-0 min-w-0">
            <SpecCard {...spec} />
          </div>
        ))}

      </div>

    </Section>
  );
}