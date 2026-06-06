import { type Project } from "@/lib/types";

/**
 * Portfolio project data.
 * Add new projects here — they will automatically appear on the projects page.
 */
export const projects: Project[] = [
  {
    slug: "example-project",
    title: "Example Project",
    description:
      "A placeholder project to demonstrate the portfolio structure. Replace this with your real projects.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    thumbnail: "/images/projects/example-thumbnail.webp",
    featured: true,
    date: "2026-01-01",
  },
];

/**
 * Get all projects, optionally filtered to featured only.
 */
export function getProjects(featuredOnly = false): Project[] {
  if (featuredOnly) {
    return projects.filter((p) => p.featured);
  }
  return projects;
}

/**
 * Get a single project by slug.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
