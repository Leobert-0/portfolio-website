import type { NextConfig } from "next";
import { profile } from "./src/content/profile";

const nextConfig: NextConfig = {
  experimental: { agentUpgrade: false },
  // Vercel names a static file in its response, and browsers prefer that over the download attribute.
  headers: () => [
    {
      source: profile.resume.href,
      headers: [
        {
          key: "Content-Disposition",
          value: `inline; filename="${profile.resume.downloadName}"`,
        },
      ],
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
