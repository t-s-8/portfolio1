"use client";

import { useRef } from "react";
import ProjectPlate from "./ProjectPlate";

const LINK_LABELS = [
  ["live", "Live"],
  ["code", "Code"],
  ["demo", "Demo"],
];

function ProjectLinks({ links }) {
  return LINK_LABELS.map(([key, label]) => {
    const href = links?.[key];
    if (!href) return null;

    return (
      <a
        key={key}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="whitespace-nowrap text-ember underline-offset-4 transition-colors duration-160 hover:text-ember-2 hover:underline"
      >
        {label} ↗
      </a>
    );
  });
}

export default function ProjectEntry({ project }) {
  const spotRef = useRef(null);

  function handlePointerMove(event) {
    const node = spotRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    node.style.setProperty("--spot-x", `${x}px`);
    node.style.setProperty("--spot-y", `${y}px`);
  }

  const isPrimary = project.tier === "primary";

  return (
    <article
      onPointerMove={handlePointerMove}
      className={`group/entry relative overflow-hidden border-t border-line ${
        isPrimary ? "py-10 md:py-14" : "py-8 md:py-9"
      }`}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/entry:opacity-100 motion-reduce:transition-none motion-reduce:group-hover/entry:opacity-0"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(210, 96, 58, 0.10), transparent 75%)",
        }}
      />

      {isPrimary ? (
        <div className="relative z-10 items-start lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="flex items-start gap-4 sm:gap-6 lg:col-span-7">
            <span className="shrink-0 pt-2 text-meta tabular-nums text-ember lg:pt-3">
              {project.index}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="text-h2 text-paper">{project.name}</h3>
              <p className="mt-2 text-lede">{project.role}</p>
              <p className="mt-5 max-w-[62ch] text-body">
                {project.description}
              </p>

              <ul className="mt-6 space-y-1.5 text-meta text-paper-2">
                {project.metrics.map((metric) => (
                  <li key={metric}>{metric}</li>
                ))}
              </ul>

              <p className="mt-5 text-meta text-paper-3">
                {project.stack.join(" · ")}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-meta">
                <ProjectLinks links={project.links} />
              </div>
            </div>
          </div>

          <div className="mt-8 lg:col-span-5 lg:mt-0">
            <ProjectPlate project={project} />
          </div>
        </div>
      ) : (
        <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-baseline md:gap-6">
          <span className="text-meta tabular-nums text-ember md:col-span-1">
            {project.index}
          </span>

          <h3 className="font-display text-[1.75rem] leading-[1.1] text-paper md:col-span-3">
            {project.name}
          </h3>

          <div className="min-w-0 md:col-span-6">
            <p className="text-body text-[0.9375rem]">{project.summary}</p>
            <p className="mt-2 text-meta text-paper-3">
              {project.metrics.join(" · ")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-meta md:col-span-2 md:justify-end">
            <ProjectLinks links={project.links} />
          </div>
        </div>
      )}
    </article>
  );
}
