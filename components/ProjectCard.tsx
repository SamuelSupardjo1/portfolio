import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/content";
import { Tag } from "@/components/Section";
import { BrowserFrame } from "@/components/BrowserFrame";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col border border-line p-6 transition-all duration-300 ease-[var(--ease-pen)] hover:-translate-y-1 hover:border-ink hover:bg-paper-2"
    >
      {project.cover && project.coverStyle === "browser" && (
        <div className="mb-6">
          <BrowserFrame src={project.cover} alt="" sizes="(min-width: 768px) 40vw, 100vw" zoom />
        </div>
      )}
      {project.cover && project.coverStyle !== "browser" && (
        <div className="mb-6 overflow-hidden border border-line">
          <Image src={project.cover} alt="" width={1200} height={750} className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-[var(--ease-pen)] group-hover:scale-105" />
        </div>
      )}
      <p className="eyebrow">
        {String(index + 1).padStart(2, "0")}
        {project.year ? ` · ${project.year}` : ""}
      </p>
      <h3 className="mt-3 text-2xl transition-colors duration-150 group-hover:text-pen">{project.title}</h3>
      <p className="mt-1 text-sm text-ink-2">{project.role}</p>
      <p className="mt-4 text-ink-2">{project.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>
      <span className="mt-auto pt-6 text-sm font-medium">
        Read case study <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
