import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import { projects } from "@/data/projects";
import ProjectEntry from "./ProjectEntry";

export default function Work() {
  return (
    <Section id="work" className="bg-ink-900">
      <SectionTitle title="Selected work" />
      <p className="mt-3 text-meta">Five projects. All live, all with source.</p>

      <div className="mt-12 border-b border-line md:mt-16">
        {projects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
