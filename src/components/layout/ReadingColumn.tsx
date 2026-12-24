import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export function ReadingColumn() {
  return (
    <main
      id="content"
      tabIndex={-1}
      className="min-w-0 scroll-mt-nav-clearance space-y-sections px-gutter pt-[26px] pb-panel-y split:scroll-mt-0 split:pt-panel-y split:pl-[2cqw]"
    >
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
    </main>
  );
}
