type WebAddress = `https://${string}`;
type ExperienceDate = `${number}` | `${number}-${number}`;

export type SiteMeta = {
  title: string;
  description: string;
  url: string;
  locale: string;
};

export type ContactLink = {
  label: string;
} & (
  | { kind: "github" | "linkedin"; href: WebAddress }
  | { kind: "email"; href: `mailto:${string}` }
);

export type Profile = {
  name: string;
  title: string;
  introduction: string;
  contactLinks: ContactLink[];
  resume: { href: "/resume.pdf"; downloadName: `${string}.pdf` };
};

export type SectionId = "about" | "experience" | "projects";

export type SectionDefinition = {
  id: SectionId;
  label: string;
};

export type AboutContent = {
  paragraphs: [string, string, string?];
};

export type ExperienceItem = {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: WebAddress;
  start: ExperienceDate;
  end: ExperienceDate | "present";
  contribution: string;
  outcome?: string;
  technologies: string[];
};

export type ProjectItem = {
  id: string;
  title: string;
  problem: string;
  contribution: string;
  result: string;
  technologies: string[];
  // “private” means that the project may be described but not shown.
  thumbnail: { src: string; alt: string; width: number; height: number } | "private";
  links: { demo?: WebAddress; repository?: WebAddress };
};
