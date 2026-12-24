import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PLACEHOLDER_PREFIX } from "../src/lib/constants.ts";
import { findPlaceholders } from "../src/lib/placeholders.ts";

const issues = new Set<string>();

function hasFile(path: string) {
  const file = statSync(path, { throwIfNoEntry: false });
  return file?.isFile() && file.size > 0;
}

for (const directory of ["src/content", "src/app"]) {
  for (const file of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    if (!file.isFile() || !/\.(?:tsx?|mdx?|json|txt)$/.test(file.name)) continue;
    const path = join(file.parentPath, file.name);
    for (const { line, text } of findPlaceholders(readFileSync(path, "utf8"))) {
      issues.add(`${path}:${line} ${text}`);
    }
  }
}

for (const name of ["site", "profile", "about", "experience", "projects"]) {
  const path = `src/content/${name}.ts`;
  if (!hasFile(path)) issues.add(`${path} ${PLACEHOLDER_PREFIX}${name} content]`);
}

if (!hasFile("public/resume.pdf")) issues.add("Missing or empty file: public/resume.pdf");

if (hasFile("src/content/profile.ts")) {
  const { profile } = await import("../src/content/profile.ts");
  for (const { kind, href } of profile.contactLinks) {
    if (!href.trim()) issues.add(`Empty ${kind} link`);
  }
}

if (hasFile("src/content/projects.ts")) {
  const { projects } = await import("../src/content/projects.ts");
  for (const project of projects) {
    if (project.thumbnail !== "private") {
      const src = project.thumbnail?.src;
      if (!src?.startsWith("/projects/") || !hasFile(join("public", src))) {
        issues.add(`${project.id}: missing thumbnail ${src || "(no source)"}`);
      }
    }
    for (const [kind, href] of Object.entries(project.links)) {
      if (typeof href !== "string" || !href.trim()) issues.add(`${project.id}: empty ${kind} link`);
    }
  }
}

if (issues.size > 0) {
  process.stderr.write(`${[...issues].join("\n")}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write("Content checks passed.\n");
}
