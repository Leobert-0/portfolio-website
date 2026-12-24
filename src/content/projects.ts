import type { ProjectItem } from "./types";

// Reserve the planned image size until the owner supplies each screenshot.
const thumbnailSize = { width: 660, height: 408 };

export const projects = [
  {
    id: "health-radar",
    title: "Health Radar",
    problem: "How do outbreak trends vary by country, and how have case counts changed over time?",
    contribution:
      "I combined WHO data with live disease.sh reports and used weekly case growth to calculate country risk scores.",
    result:
      "I built a dashboard where people can explore outbreaks on a world map and compare 30 days of case history.",
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "Supabase", "PostgreSQL"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/health-radar.webp",
      alt: "[PLACEHOLDER: describe the Health Radar screenshot]",
    },
    links: {},
  },
  {
    id: "argonavis",
    title: "ArgoNavis",
    problem:
      "PRIME Philippines needed to manage vehicle bookings and follow each trip from approval to completion.",
    contribution:
      "I built REST APIs for booking validation, vehicle records and trip tracking. I also implemented authentication with NextAuth and JWT.",
    result: "The fleet platform validates bookings and supports five user roles.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "JWT"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/argonavis.webp",
      alt: "[PLACEHOLDER: describe the ArgoNavis screenshot]",
    },
    links: {},
  },
  {
    id: "burial-dbms",
    title: "Burial-DBMS",
    problem: "How can someone check a burial plot’s availability without leaving the map?",
    contribution:
      "I co-developed a map with 505 clickable areas that retrieve records through FastAPI.",
    result: "Selecting an area shows the plot details and availability directly on the map.",
    technologies: ["JavaScript", "Python", "FastAPI", "SQLAlchemy", "SQLite"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/burial-dbms.webp",
      alt: "[PLACEHOLDER: describe the Burial-DBMS screenshot]",
    },
    links: { repository: "https://github.com/dandee77/Burial-DBMS" },
  },
  {
    id: "atlag-drainage-monitoring",
    title: "Atlag Drainage Monitoring",
    problem: "How can someone review water levels and drain blockages for a specific period?",
    contribution: "I added date filters and CSV exports to the prototype dashboard.",
    result: "Both features are available in the prototype. The capstone is still in progress.",
    technologies: ["React", "Express.js", "PostgreSQL"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/atlag-drainage-monitoring.webp",
      alt: "[PLACEHOLDER: describe the Atlag Drainage Monitoring screenshot]",
    },
    links: { repository: "https://github.com/Leobert-0/atlag-node-capstone" },
  },
  {
    id: "rhodesian-sales-corp",
    title: "Rhodesian Sales Corp Website",
    problem:
      "Rhodesian Sales Corp needed a corporate website that visitors could easily navigate across devices and browsers.",
    contribution: "I designed a responsive, cross-browser website with HTML, CSS and JavaScript.",
    result: "The website is live on Netlify.",
    technologies: ["HTML", "CSS", "JavaScript"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/rhodesian-sales-corp.webp",
      alt: "[PLACEHOLDER: describe the Rhodesian Sales Corp Website screenshot]",
    },
    links: { demo: "https://rhodesian.netlify.app/" },
  },
  {
    id: "ironcore-gym-management",
    title: "IronCore Gym Management",
    problem:
      "Gym membership renewals need to preserve past records, and check-ins should count only once.",
    contribution:
      "I implemented membership renewals and check-in validation. I tested eight API workflows with Vitest and Supertest, including expired memberships and inventory limits.",
    result: "The system keeps prior membership records and blocks duplicate check-ins.",
    technologies: ["React", "TypeScript", "Express.js", "Prisma", "SQLite"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/ironcore-gym-management.webp",
      alt: "[PLACEHOLDER: describe the IronCore Gym Management screenshot]",
    },
    links: { repository: "https://github.com/Leobert-0/Gym-management-system" },
  },
  {
    id: "mirror-match",
    title: "Mirror Match",
    problem: "How can an AI opponent react to attacks in a 2D browser game?",
    contribution:
      "I built a browser game with projectile collisions, skill cooldowns and an AI opponent.",
    result: "The opponent can dodge attacks. The game is still in development.",
    technologies: ["TypeScript", "Phaser", "Vite"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/mirror-match.webp",
      alt: "[PLACEHOLDER: describe the Mirror Match screenshot]",
    },
    links: { repository: "https://github.com/Leobert-0/mirror-match" },
  },
] satisfies ProjectItem[];
