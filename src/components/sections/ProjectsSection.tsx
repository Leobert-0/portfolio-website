import { ProjectEntry } from "@/components/entries/ProjectEntry";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTagList } from "@/components/ui/TechTagList";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-14 split:scroll-mt-panel-y"
    >
      <SectionHeading sectionId="projects">Projects</SectionHeading>
      <ul className="space-y-entries">
        {projects.map(({ thumbnail: _thumbnail, technologies, ...project }) => (
          <ProjectEntry key={project.id} project={project}>
            <TechTagList technologies={technologies} label={`Technologies for ${project.title}`} />
          </ProjectEntry>
        ))}
      </ul>
    </section>
  );
}
