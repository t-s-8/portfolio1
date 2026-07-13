import Container from "./Container";

export default function Section({
  children,
  className = "",
  id,
}) {
  return (
    <section
      id={id}
      className={`relative py-20 lg:py-24 overflow-hidden ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}