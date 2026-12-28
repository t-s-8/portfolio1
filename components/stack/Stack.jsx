import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import { stack } from "@/data/stack";

export default function Stack() {
  return (
    <Section id="stack" className="bg-ink-950">
      <SectionTitle title="What I work with" />

      <dl className="mt-12 md:mt-16 border-b border-line">
        {stack.map((group) => (
          <div
            key={group.label}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 border-t border-line py-6 md:py-7 items-baseline"
          >
            <dt className="md:col-span-3 text-meta text-paper-3">
              {group.label}
            </dt>
            <dd className="md:col-span-9 text-body text-paper-2">
              {group.items.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
