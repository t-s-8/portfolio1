import BackgroundGlow from "@/components/background/BackgroundGlow";
import GridBackground from "@/components/background/GridBackground";
import HeroStatement from "./HeroStatement";
import PortraitCard from "./PortraitCard";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink-950"
      style={{ paddingTop: "var(--nav-safe, 96px)", paddingBottom: "48px" }}
    >
      <BackgroundGlow />
      <GridBackground />

      {/* Glow #2: Hero centre bloom */}
      <div
        aria-hidden="true"
        data-hero-bg="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D2603A]/[0.06] blur-[180px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-8 px-[clamp(20px,5vw,56px)] lg:grid-cols-12 lg:gap-10">
        <div className="order-1 w-full lg:col-span-7">
          <HeroStatement />
        </div>

        <div className="order-2 flex w-full justify-start lg:col-span-5 lg:justify-end">
          <PortraitCard />
        </div>
      </div>
    </section>
  );
}
