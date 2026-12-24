import { ExperienceEntry } from "@/components/entries/ExperienceEntry";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-nav-clearance split:scroll-mt-panel-y"
    >
      <SectionHeading sectionId="experience">Experience</SectionHeading>
      <ol className="space-y-entries">
        {experience.map((role) => (
          <ExperienceEntry key={role.id} role={role} />
        ))}
      </ol>
    </section>
  );
}
