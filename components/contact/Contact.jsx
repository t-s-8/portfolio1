"use client";

import { useRef } from "react";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";

const contacts = [
  {
    label: "Email",
    value: "salampuriatushar8521@gmail.com",
    href: "mailto:salampuriatushar8521@gmail.com",
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/t-s-8",
    href: "https://github.com/t-s-8",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/tushar-salampuria-0b9a3b300",
    href: "https://linkedin.com/in/tushar-salampuria-0b9a3b300",
    external: true,
  },
  {
    label: "CV",
    value: "Download CV",
    href: "/resume.pdf",
    external: true,
    download: "Tushar_Salampuria_Resume.pdf",
  },
];

function ContactRow({ item }) {
  const rowRef = useRef(null);

  function handlePointerMove(event) {
    const el = rowRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <a
      ref={rowRef}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      download={item.download}
      onPointerMove={handlePointerMove}
      className="group relative block overflow-hidden border-t border-line focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ember focus-visible:ring-inset"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(210, 96, 58, 0.10), transparent 70%)",
        }}
      />

      <span className="relative grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline py-6 md:py-7 px-1 -mx-1">
        <span className="sm:col-span-3 text-meta text-paper-3">
          {item.label}
        </span>
        <span className="sm:col-span-8 text-body text-paper break-all sm:break-words min-w-0">
          {item.value}
        </span>
        <span
          aria-hidden="true"
          className="sm:col-span-1 sm:text-right text-meta text-ember group-hover:text-ember-2 transition-colors duration-160 motion-reduce:transition-none"
        >
          ↗
        </span>
      </span>
    </a>
  );
}

export default function Contact() {
  return (
    <Section id="contact" className="bg-ink-950">
      <SectionTitle
        title="Contact"
        sub="Open to internships and research work. Email is the fastest way."
      />

      <div className="mt-12 md:mt-16 border-b border-line">
        {contacts.map((item) => (
          <ContactRow key={item.label} item={item} />
        ))}
      </div>
    </Section>
  );
}
