import type { ProjectItem } from "./types";

// Every screenshot is exported at this size.
const thumbnailSize = { width: 660, height: 408 };

export const projects = [
  {
    id: "health-radar",
    title: "Health Radar",
    problem: "How do outbreak trends vary by country, and how have case counts changed over time?",
    contribution:
      "I developed the backend and the API integrations that fetch data from sources such as WHO and disease.sh. I also built the risk score feature, with an algorithm based on weekly case growth.",
    result:
      "Our team’s dashboard lets people explore outbreaks on a world map and compare 30 days of case history.",
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "Supabase", "PostgreSQL"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/health-radar.webp",
      alt: "World map in Health Radar with a red marker on each reporting country and a country search box",
    },
    links: { demo: "https://healthradarsurveillance.vercel.app/home" },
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
    thumbnail: "private",
    links: {},
  },
  {
    id: "burial-dbms",
    title: "Burial-DBMS",
    problem: "How can someone check a burial plot’s availability without leaving the map?",
    contribution: "I was in charge of plotting the cemetery map, making its 505 areas clickable.",
    result: "Selecting an area shows the plot details and availability directly on the map.",
    technologies: ["JavaScript", "Python", "FastAPI", "SQLAlchemy", "SQLite"],
    thumbnail: {
      ...thumbnailSize,
      src: "/projects/burial-dbms.webp",
      alt: "Aerial view of cemetery plots in Burial-DBMS, beside a guide to plot types",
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
      alt: "Drainage dashboard with simulated data, showing nodes online, active alerts and a site map",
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
      alt: "Rhodesian Sales Corp home page with the headline Trusted Partner in Distribution and Wholesale",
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
      alt: "IronCore dashboard with sample data, showing today’s visits, active members and expiring memberships",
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
      alt: "Pixel art arena in Mirror Match, where a knight and a mage face each other across a river",
    },
    links: { repository: "https://github.com/Leobert-0/mirror-match" },
  },
] satisfies ProjectItem[];
