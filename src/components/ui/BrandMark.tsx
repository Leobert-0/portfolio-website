import { cn } from "@/lib/cn";

type Props = { name: "github" | "linkedin" };

// The official files are used as masks, so one file serves the white and the black version.
export function BrandMark({ name }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "brand-mark h-[21px]",
        name === "github" ? "brand-github aspect-[98/96]" : "brand-linkedin aspect-[840/779]",
      )}
    />
  );
}
