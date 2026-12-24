import type { SectionId } from "@/content/types";

type Props = { sectionId: SectionId; children: string };

export function SectionHeading({ sectionId, children }: Props) {
  return (
    <h2
      id={`${sectionId}-heading`}
      className="mb-heading-content flex items-center gap-[15px] text-section text-title uppercase"
    >
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-rule" />
    </h2>
  );
}
