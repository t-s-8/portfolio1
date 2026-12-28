import Image from "next/image";

export default function ProjectPlate({ project }) {
  if (project.cover) {
    return (
      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[6px] border border-line bg-ink-850">
        <Image
          src={project.cover}
          alt={`${project.name} preview`}
          fill
          sizes="(max-width: 1023px) 100vw, 440px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`${project.name} specimen plate`}
      className="relative flex aspect-[3/2] min-h-fit w-full flex-col justify-between overflow-hidden rounded-[6px] border border-line bg-ink-850 p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(360px circle at 28% 22%, rgba(210, 96, 58, 0.04), transparent 75%)",
        }}
      />

      <span
        aria-hidden="true"
        className="relative z-10 select-none font-display text-[3.5rem] leading-none tracking-[-0.03em] sm:text-[5rem]"
        style={{ color: "rgba(210, 96, 58, 0.12)" }}
      >
        {project.index}
      </span>

      <dl className="relative z-10 mt-6 border-b border-line sm:mt-auto">
        {project.metrics.map((metric, idx) => (
          <div
            key={metric}
            className="flex items-baseline justify-between gap-4 border-t border-line py-1.5 font-mono text-[0.8125rem] leading-[1.4] sm:py-2"
          >
            <dt className="shrink-0 tabular-nums text-paper-3">
              {String(idx + 1).padStart(2, "0")}
            </dt>
            <dd className="text-right text-paper-2">{metric}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
