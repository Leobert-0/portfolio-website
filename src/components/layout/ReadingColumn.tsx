import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { projects } from "@/content/projects";

export function ReadingColumn() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="min-w-0 space-y-sections px-gutter pt-[26px] pb-panel-y split:pt-panel-y split:pl-[2cqw]"
    >
      <AboutSection />
      <ExperienceSection />
      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="shell-heading text-section text-title uppercase">
          Projects
        </h2>
        <div aria-hidden="true" className="mt-heading-content space-y-entries">
          {projects.map(({ id }) => (
            <div key={id} className="grid grid-cols-[24%_1fr] gap-x-[4.3%]">
              <div className="aspect-[330/204] w-full rounded-thumb bg-row" />
              <div className="shell-lines">
                <div className="w-1/2" />
                <div />
                <div className="w-4/5" />
                <div className="w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
