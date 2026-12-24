import { TechTagList } from "@/components/ui/TechTagList";
import type { ExperienceItem } from "@/content/types";
import { formatExperienceDates } from "@/lib/formatExperienceDates";

type Props = { role: ExperienceItem };

export function ExperienceEntry({ role }: Props) {
  const title = `${role.role} · ${role.organization}`;

  return (
    <li className="entry grid gap-y-[5px] medium:grid-cols-[24%_1fr] medium:gap-x-[4.3%]">
      <p className="text-date text-quiet">{formatExperienceDates(role.start, role.end)}</p>
      <div className="min-w-0 wrap-anywhere">
        <h3 className="text-entry">
          {role.organizationUrl ? (
            <a className="inline-flex min-h-11 items-center" href={role.organizationUrl}>
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="mt-entry-body text-body text-copy">{role.contribution}</p>
        {role.outcome && <p className="mt-entry-body text-body text-copy">{role.outcome}</p>}
        <TechTagList
          technologies={role.technologies}
          label={`Technologies at ${role.organization}`}
        />
      </div>
    </li>
  );
}
