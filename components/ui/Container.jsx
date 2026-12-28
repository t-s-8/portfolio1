export default function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1160px] px-[clamp(20px,5vw,56px)] ${className}`}
    >
      {children}
    </div>
  );
}
