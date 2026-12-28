export default function Panel({ children, className = "" }) {
  return (
    <div className={`rounded-[12px] border border-line bg-ink-900 ${className}`}>
      {children}
    </div>
  );
}
