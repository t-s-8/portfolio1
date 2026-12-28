export default function BackgroundGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none overflow-hidden absolute inset-0 max-w-full"
    >
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D2603A]/[0.14] blur-[160px]" />
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-[#E0A868]/[0.10] blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#F4EEE4]/[0.05] blur-[120px]" />
    </div>
  );
}
