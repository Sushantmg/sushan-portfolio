import { projectBySlug, projects } from "@/lib/data";
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Project case file — Sushan Tamang";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectBySlug(slug);

  if (!project) {
    return ogCard({
      eyebrow: "case file",
      title: "Project not found",
      subtitle: "Browse the case files in the portfolio.",
    });
  }

  const index = projects.findIndex((p) => p.name === project.name);
  const pad = (n: number) => String(n).padStart(2, "0");

  return ogCard({
    eyebrow: `case file / ${pad(index + 1)}`,
    title: project.name,
    subtitle: project.tagline,
    tags: project.tags,
    footer: `${pad(index + 1)} / ${pad(projects.length)}`,
  });
}
