export default function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none overflow-hidden absolute inset-0 max-w-full opacity-[0.10]"
    >
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(to_right,rgba(244,238,228,0.35)_1px,transparent_1px)]
          bg-[size:80px_80px]
        "
      />
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(to_bottom,rgba(244,238,228,0.35)_1px,transparent_1px)]
          bg-[size:80px_80px]
        "
      />
    </div>
  );
}
