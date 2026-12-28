import Container from "./Container";

export default function Section({ id, children, className = "bg-ink-950" }) {
  const bgClass = /\bbg-/.test(className) ? "" : "bg-ink-950";
  const classes = [
    "relative w-full border-t border-line py-[clamp(72px,9vw,132px)] overflow-x-clip",
    bgClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} className={classes}>
      <Container>{children}</Container>
    </section>
  );
}
