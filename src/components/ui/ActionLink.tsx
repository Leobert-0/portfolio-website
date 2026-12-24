import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  variant: "primary" | "secondary";
  icon: LucideIcon;
  download?: string;
  children: string;
};

const variants = {
  primary:
    "border-teal bg-teal text-ink hover:border-fill hover:bg-fill focus-visible:border-fill focus-visible:bg-fill",
  secondary:
    "border-edge bg-transparent text-title hover:border-teal hover:bg-tint hover:text-teal focus-visible:border-teal focus-visible:bg-tint focus-visible:text-teal",
} satisfies Record<Props["variant"], string>;

export function ActionLink({ href, variant, icon: Icon, download, children }: Props) {
  return (
    <a
      href={href}
      download={download}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-action border px-[clamp(12px,1.6cqw,19px)] text-action transition-colors duration-(--motion-nav)",
        variants[variant],
      )}
    >
      {children}
      <Icon aria-hidden="true" size={16} className="shrink-0" />
    </a>
  );
}
