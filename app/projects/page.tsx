import type { Metadata } from "next";
import { projects } from "@/lib/content";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects", description: "All projects and case studies." };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 lg:py-24">
      <p className="eyebrow">Index</p>
      <h1 className="mt-3 text-5xl">All projects</h1>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <ProjectCard project={p} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}
