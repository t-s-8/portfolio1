export default function SectionTitle({ label, title, sub }) {
  return (
    <div>
      {label ? <p className="text-micro text-ember mb-4">{label}</p> : null}
      <h2 className="text-h2 text-paper max-w-[20ch]">{title}</h2>
      {sub ? <p className="mt-4 text-lede max-w-[62ch]">{sub}</p> : null}
    </div>
  );
}
