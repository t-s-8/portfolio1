import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";

export default function HeroStatement() {
  return (
    <div className="text-left">
      <h1 className="text-hero font-display text-paper">
        Tushar
        <br />
        Salampuria
      </h1>

      <p className="text-lede mt-6 max-w-[44ch] text-paper-2">{profile.lede}</p>

      <p className="text-micro mt-5 text-paper-3">{profile.status}</p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button href="#work" variant="primary">
          See the work
        </Button>
        <Button
          href={profile.resumeHref}
          variant="secondary"
          download="Tushar_Salampuria_Resume.pdf"
        >
          Download CV
        </Button>
      </div>
    </div>
  );
}
