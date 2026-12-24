"use client";

import { ExternalLink, Maximize2 } from "lucide-react";
import { type ReactNode, useRef } from "react";
import type { ProjectItem } from "@/content/types";
import { ProjectDialog } from "./ProjectDialog";

type Props = {
  project: Omit<ProjectItem, "thumbnail" | "technologies">;
  thumbnail: ReactNode;
  preview: ReactNode;
  children: ReactNode;
};

export function ProjectEntry({ project, thumbnail, preview, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items = [
    { href: project.links.demo, label: "Live demo", name: `Live demo of ${project.title}` },
    {
      href: project.links.repository,
      label: "Repository",
      name: `Repository for ${project.title}`,
    },
  ].filter((link) => link.href);
  const links = items.length > 0 && (
    <div className="relative z-[1] flex w-fit flex-wrap gap-x-heading-content text-action text-teal">
      {items.map(({ href, label, name }) => (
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
  );

  return (
    <li className="entry grid grid-cols-[24%_1fr] items-start gap-x-[4.3%]">
      {thumbnail}
      <div className="min-w-0 wrap-anywhere">
        <h3 className="text-entry">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              // Safari does not focus a clicked button, and closing returns to the focused element.
              event.currentTarget.focus({ preventScroll: true });
              dialogRef.current?.showModal();
            }}
            className="entry-action flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 text-left"
          >
            {project.title}
            <Maximize2 aria-hidden="true" size={16} className="shrink-0" />
          </button>
        </h3>
        <p className="mt-entry-body text-body text-copy">{project.problem}</p>
        {children}
        {links}
      </div>
      <ProjectDialog
        ref={dialogRef}
        titleId={`${project.id}-title`}
        title={project.title}
        preview={preview}
      >
        <p className="mt-entry-body text-about text-copy">{project.problem}</p>
        {children}
        <dl className="mt-heading-content text-about text-copy">
          <dt className="text-entry text-title">My contribution</dt>
          <dd className="mt-entry-body">{project.contribution}</dd>
          <dt className="mt-heading-content text-entry text-title">Result</dt>
          <dd className="mt-entry-body">{project.result}</dd>
        </dl>
        {links}
      </ProjectDialog>
    </li>
  );
}
