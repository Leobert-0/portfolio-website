"use client";

import { ChevronDown, ExternalLink } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { ProjectItem } from "@/content/types";

type Props = {
  project: Omit<ProjectItem, "thumbnail" | "technologies">;
  children: ReactNode;
};

export function ProjectEntry({ project, children }: Props) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `${project.id}-details`;
  const links = [
    { href: project.links.demo, label: "Live demo", name: `Live demo of ${project.title}` },
    {
      href: project.links.repository,
      label: "Repository",
      name: `Repository for ${project.title}`,
    },
  ].filter((link) => link.href);

  return (
    <li className="entry grid grid-cols-[24%_1fr] items-start gap-x-[4.3%]">
      <div aria-hidden="true" className="aspect-[330/204] w-full rounded-thumb bg-row" />
      <div className="min-w-0 wrap-anywhere">
        <h3 className="text-entry">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((open) => !open)}
            className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 text-left"
          >
            {project.title}
            <ChevronDown
              aria-hidden="true"
              size={16}
              className="shrink-0 transition-transform duration-(--motion-nav) group-aria-expanded:rotate-180"
            />
          </button>
        </h3>
        <p className="mt-entry-body text-body text-copy">{project.problem}</p>
        {children}
        <dl id={detailsId} hidden={!expanded} className="mt-paragraph text-body text-copy">
          <dt className="text-entry text-title">My contribution</dt>
          <dd className="mt-entry-body">{project.contribution}</dd>
          <dt className="mt-paragraph text-entry text-title">Result</dt>
          <dd className="mt-entry-body">{project.result}</dd>
        </dl>
        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-heading-content text-action text-teal">
            {links.map(({ href, label, name }) => (
              <a
                key={label}
                href={href}
                aria-label={name}
                className="inline-flex min-h-11 items-center gap-1 hover:underline focus-visible:underline"
              >
                {label} <ExternalLink aria-hidden="true" size={16} />
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
