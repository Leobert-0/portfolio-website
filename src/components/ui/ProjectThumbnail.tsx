import { Lock } from "lucide-react";
import Image from "next/image";
import type { ProjectItem } from "@/content/types";
import { cn } from "@/lib/cn";

type Props = { thumbnail: ProjectItem["thumbnail"]; size?: "row" | "dialog" };

const frame = "aspect-[330/204] w-full rounded-thumb bg-row";

export function ProjectThumbnail({ thumbnail, size = "row" }: Props) {
  if (thumbnail === "private") {
    if (size === "dialog") return null;
    return (
      <div className={`${frame} grid place-items-center text-quiet`}>
        <Lock role="img" aria-label="Private project, no screenshot" size={20} />
      </div>
    );
  }

  const { src, alt, width, height } = thumbnail;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={size === "row" ? "150px" : "544px"}
      className={cn(
        "object-cover text-tag",
        size === "row"
          ? frame
          : "aspect-[330/204] max-h-[27dvh] w-full rounded-t-panel bg-row object-top",
      )}
    />
  );
}
