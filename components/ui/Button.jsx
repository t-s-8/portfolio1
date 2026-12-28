const BASE_CLASSES =
  "inline-flex items-center justify-center text-[0.9375rem] leading-none transition-[background-color,border-color,color,box-shadow] duration-[160ms] [transition-timing-function:var(--ease-out)] focus-visible:outline-2 focus-visible:outline-ember focus-visible:outline-offset-2 whitespace-nowrap";

const VARIANT_CLASSES = {
  primary:
    "rounded-full px-6 py-3 bg-ember text-ink-950 font-medium hover:bg-ember-2 hover:shadow-[0_0_60px_rgba(210,96,58,0.30)]",
  secondary:
    "rounded-full px-6 py-3 border border-line bg-ink-850 text-paper hover:bg-ink-800 hover:border-paper-3/60",
  ghost:
    "px-0 py-0 rounded-none text-ember hover:text-ember-2 underline-offset-4 hover:underline",
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  download,
  className = "",
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const classes = `${BASE_CLASSES} ${variantClass} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
