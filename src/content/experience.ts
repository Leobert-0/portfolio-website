import type { ExperienceItem } from "./types";

export const experience = [
  {
    id: "setpoint-qa-engineer",
    role: "QA Engineer",
    organization: "SETPOINT",
    start: "2026",
    end: "present",
    contribution:
      "I automate browser tests for membership records, check-ins, check-outs and activity history. I also test role-based access, responsive navigation and payment flows for GCash and Pay Later.",
    technologies: ["Playwright"],
  },
  {
    id: "prime-philippines-qa-intern",
    role: "QA Engineer Intern (OJT)",
    organization: "PRIME Philippines",
    start: "2026",
    end: "2026",
    contribution:
      "I contributed to the ArgoNavis backend and manually tested bookings, itineraries and vehicle profiles. I verified account creation and role assignment across the fleet management platform.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth"],
  },
] satisfies ExperienceItem[];
