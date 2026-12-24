import { ArrowDown, Download } from "lucide-react";
import { ActionLink } from "@/components/ui/ActionLink";
import { profile } from "@/content/profile";

export function ProfileActions() {
  return (
    <div className="mt-intro-actions flex flex-wrap gap-2 @max-[348px]/portfolio:gap-1.5 wide:gap-2.5">
      <ActionLink href="#projects" variant="primary" icon={ArrowDown}>
        View my work
      </ActionLink>
      <ActionLink
        href={profile.resume.href}
        download={profile.resume.downloadName}
        variant="secondary"
        icon={Download}
      >
        Download résumé
      </ActionLink>
    </div>
  );
}
