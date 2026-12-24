import type { MetadataRoute } from "next";
import { productionUrl } from "./siteUrl";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: productionUrl ? new URL("/sitemap.xml", productionUrl).href : undefined,
  };
}
