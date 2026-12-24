import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/ActionLink";

export const metadata: Metadata = {
  title: "Page not found",
  openGraph: { images: [] },
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-heading-content px-gutter py-panel-y text-center">
      <h1 className="text-name text-title">Page not found</h1>
      <p className="text-intro">There’s no page at this address.</p>
      <ActionLink href="/" variant="primary" icon={ArrowRight}>
        Go to the portfolio
      </ActionLink>
    </main>
  );
}
