import { ProjectEntry } from "@/components/entries/ProjectEntry";
import { BackToTop } from "@/components/ui/BackToTop";
import { ProjectThumbnail } from "@/components/ui/ProjectThumbnail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTagList } from "@/components/ui/TechTagList";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-nav-clearance split:scroll-mt-panel-y"
    >
      <SectionHeading sectionId="projects">Projects</SectionHeading>
      <ul className="project-list space-y-entries">
        {projects.map(({ thumbnail, technologies, ...project }) => (
          <ProjectEntry
            key={project.id}
            project={project}
            thumbnail={<ProjectThumbnail thumbnail={thumbnail} />}
            preview={<ProjectThumbnail thumbnail={thumbnail} size="dialog" />}
          >
            <TechTagList technologies={technologies} label={`Technologies for ${project.title}`} />
          </ProjectEntry>
        ))}
      </ul>
      <BackToTop />
    </section>
  );
}
