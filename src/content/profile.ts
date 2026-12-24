import type { Profile } from "./types";

export const profile = {
  name: "Leobert Jaspe",
  title: "Junior Full-Stack Developer",
  introduction: "I build and test web apps that help teams manage bookings and memberships.",
  contactLinks: [
    { kind: "github", href: "https://github.com/Leobert-0", label: "GitHub profile" },
    {
      kind: "linkedin",
      href: "https://www.linkedin.com/in/leobert-jaspe-603949402/",
      label: "LinkedIn profile",
    },
    { kind: "email", href: "mailto:leobert.jaspe0726@gmail.com", label: "Email Leobert" },
  ],
  resume: {
    href: "/resume.pdf",
    downloadName: "Leobert-resume.pdf",
  },
} satisfies Profile;
