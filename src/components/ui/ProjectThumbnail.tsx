import { Lock } from "lucide-react";
import Image from "next/image";
import type { ProjectItem } from "@/content/types";

type Props = { thumbnail: ProjectItem["thumbnail"] };

const frame = "aspect-[330/204] w-full rounded-thumb bg-row";

export function ProjectThumbnail({ thumbnail }: Props) {
  if (thumbnail === "private")
    return (
      <div className={`${frame} grid place-items-center text-quiet`}>
        <Lock role="img" aria-label="Private project, no screenshot" size={20} />
      </div>
    );

  const { src, alt, width, height } = thumbnail;
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="150px"
      className={`${frame} object-cover text-tag`}
    />
  );
}
