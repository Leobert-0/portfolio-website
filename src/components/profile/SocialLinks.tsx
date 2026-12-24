import { Mail } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import type { ContactLink } from "@/content/types";

type Props = { links: ContactLink[] };

export function SocialLinks({ links }: Props) {
  if (links.length === 0) return null;

  return (
    <nav
      aria-label="Contact"
      className="-ml-[11px] flex flex-wrap items-center gap-2 px-gutter pt-1.5 split:pt-0"
    >
      {links.map(({ kind, href, label }) => (
        <a
          key={kind}
          href={href}
          aria-label={label}
          className="contact-link grid size-11 place-items-center text-mark"
        >
          {kind === "email" ? <Mail aria-hidden="true" size={20} /> : <BrandMark name={kind} />}
        </a>
      ))}
    </nav>
  );
}
