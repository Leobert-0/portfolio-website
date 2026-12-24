import { site } from "@/content/site";
import { PLACEHOLDER_PREFIX } from "@/lib/constants";

export const productionUrl = site.url.startsWith(PLACEHOLDER_PREFIX)
  ? undefined
  : new URL(site.url);
