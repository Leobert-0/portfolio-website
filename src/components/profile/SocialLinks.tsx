import { Mail } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import type { ContactLink } from "@/content/types";
import { cn } from "@/lib/cn";

type Props = { links: ContactLink[] };

export function SocialLinks({ links }: Props) {
  if (links.length === 0) return null;

  return (
    <nav
      aria-label="Contact"
      className="flex flex-wrap items-center gap-2 px-gutter pt-1.5 split:pt-0"
    >
      {links.map(({ kind, href, label }) => (
        <a
          key={kind}
          href={href}
          aria-label={label}
          className={cn(
            "grid place-items-center transition-colors duration-(--motion-nav) hover:text-title focus-visible:text-title",
            kind === "email" ? "size-11 text-quiet" : "min-h-11 min-w-11 text-action text-teal",
          )}
        >
          {kind === "email" ? <Mail aria-hidden="true" size={20} /> : <BrandMark name={kind} />}
        </a>
      ))}
    </nav>
  );
}
