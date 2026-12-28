import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" className="bg-ink-900">
      <SectionTitle title="About" />

      <p className="mt-8 md:mt-10 max-w-[62ch] text-body">
        {profile.aboutParagraph}
      </p>

      <dl className="mt-12 md:mt-14 border-b border-line max-w-[820px]">
        {profile.facts.map((fact) => (
          <div
            key={fact.label}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 border-t border-line py-5 items-baseline"
          >
            <dt className="md:col-span-3 text-meta text-paper-3">
              {fact.label}
            </dt>
            <dd className="md:col-span-9 text-body text-paper-2 max-w-[62ch]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
