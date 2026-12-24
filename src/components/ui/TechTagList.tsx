type Props = { technologies: string[]; label: string };

export function TechTagList({ technologies, label }: Props) {
  if (technologies.length === 0) return null;

  return (
    <ul aria-label={label} className="mt-entry-tags flex flex-wrap gap-1.5">
      {technologies.map((technology) => (
        <li key={technology} className="rounded-tag bg-tint px-2.5 py-[5px] text-tag text-teal">
          {technology}
        </li>
      ))}
    </ul>
  );
}
