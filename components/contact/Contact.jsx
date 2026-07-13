"use client";

import { motion } from "framer-motion";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import GlassCard from "../ui/GlassCard";
import { Mail, Download, MapPin, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const contacts = [
  {
    icon: Mail,
    title: "Email",
    value: "salampuriatushar8521@gmail.com",
    href: "mailto:salampuriatushar8521@gmail.com",
  },
  {
    icon: FaGithub,
    title: "GitHub",
    value: "t-s-8",
    href: "https://github.com/t-s-8",
  },
  {
    icon: FaLinkedin,
    title: "LinkedIn",
    value: "Tushar Salampuria",
    href: "https://linkedin.com/in/tushar-salampuria-0b9a3b300",
  },
  {
    icon: Download,
    title: "Resume",
    value: "Download CV",
    href: "/resume.pdf",
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      {/* Availability Badge */}

      <div className="mb-8 flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-5 py-2">
          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>

          <span className="text-sm font-medium text-green-300">
            Available for Software Engineering Internships
          </span>
        </div>
      </div>

      <SectionTitle
        eyebrow="LET'S CONNECT"
        title="Let's create something exceptional."
        description="I'm currently looking for software engineering internships, exciting collaborations, and opportunities to build impactful digital products. If you'd like to work together, I'd love to hear from you."
      />

      {/* Location */}

      <div className="mt-6 flex justify-center">
        <div className="flex items-center gap-2 text-zinc-400">
          <MapPin size={18} />
          <span>Jaipur, Rajasthan, India</span>
        </div>
      </div>

      {/* Cards */}

      <div className="mt-20 grid gap-6 sm:grid-cols-2">
        {contacts.map((item) => {
          const Icon = item.icon;

          return (
            <motion.a
              key={item.title}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              download={item.title === "Resume" ? "Tushar_Salampuria_Resume.pdf" : undefined}
              whileHover={{
                y: -6,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
              className="group block rounded-[32px] h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <GlassCard
                className="
                  relative
                  flex
                  h-full
                  flex-col
                  justify-between
                  rounded-[32px]
                  p-6
                  sm:p-8
                  transition-all
                  duration-300
                  hover:border-blue-500/30
                  hover:bg-white/[0.05]
                "
              >
                {/* Text Content */}
                <div className="w-full">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
                    {item.title}
                  </p>

                  <h4 className="mt-4 text-base sm:text-lg md:text-xl font-medium text-white break-all leading-normal">
                    {item.value}
                  </h4>
                </div>

                {/* Footer details: Icon & Arrow */}
                <div className="mt-8 flex items-center justify-between w-full">
                  {/* Small Icon at bottom left */}
                  <div className="text-zinc-400 transition-all duration-300 group-hover:text-blue-400 group-hover:translate-x-1 flex items-center justify-center">
                    <Icon size={18} />
                  </div>

                  {/* Arrow Indicator at bottom right */}
                  <div className="text-zinc-500 opacity-0 transform -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-blue-400 flex items-center justify-center">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </GlassCard>
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
}