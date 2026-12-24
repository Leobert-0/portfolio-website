import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/about";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-nav-clearance split:scroll-mt-panel-y"
    >
      <SectionHeading sectionId="about">About</SectionHeading>
      <div className="space-y-paragraph text-about text-copy">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
