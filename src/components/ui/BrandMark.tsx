type Props = { name: "github" | "linkedin" };

// Use text until the owner supplies the official light and dark marks.
export function BrandMark({ name }: Props) {
  return <span aria-hidden="true">{name === "github" ? "GitHub" : "LinkedIn"}</span>;
}
