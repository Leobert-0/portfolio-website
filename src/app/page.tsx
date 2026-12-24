import type { Metadata } from "next";
import { PortfolioShell } from "@/components/layout/PortfolioShell";
import { site } from "@/content/site";
import { productionUrl } from "./siteUrl";

export const metadata: Metadata = {
  alternates: { canonical: productionUrl },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    locale: site.locale,
    // Only page metadata can suppress Next's localhost image fallback before deployment.
    ...(productionUrl ? { url: productionUrl } : { images: [] }),
  },
};

export default function Page() {
  return <PortfolioShell />;
}
