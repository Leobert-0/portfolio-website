import type { MetadataRoute } from "next";
import { productionUrl } from "./siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  return productionUrl ? [{ url: productionUrl.href }] : [];
}
