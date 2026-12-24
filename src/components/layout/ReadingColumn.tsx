import { experience } from "@/content/experience";
import { projects } from "@/content/projects";

export function ReadingColumn() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="min-w-0 space-y-sections px-gutter pt-[26px] pb-panel-y split:pt-panel-y split:pl-[2cqw]"
    >
      <section id="about" aria-labelledby="about-heading">
        <h2 id="about-heading" className="shell-heading text-section text-title uppercase">
          About
        </h2>
        <div aria-hidden="true" className="mt-heading-content space-y-paragraph">
          {["w-4/5", "w-2/3", "w-1/2"].map((width) => (
            <div className="shell-lines" key={width}>
              <div />
              <div className="w-11/12" />
              <div className={width} />
            </div>
          ))}
        </div>
      </section>
      <section id="experience" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="shell-heading text-section text-title uppercase">
          Experience
        </h2>
        <div aria-hidden="true" className="mt-heading-content space-y-entries">
          {experience.map(({ id }) => (
            <div
              key={id}
              className="grid gap-y-[5px] medium:grid-cols-[24%_1fr] medium:gap-x-[4.3%]"
            >
              <div className="my-1 h-2 w-20 max-w-full rounded-thumb bg-rule" />
              <div className="shell-lines">
                <div className="w-2/3" />
                <div />
                <div className="w-11/12" />
                <div className="w-3/4" />
                <div className="w-2/5" />
              </div>
            </div>
          ))}
        </div>
      </section>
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
