import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/content";
import { Tag } from "@/components/Section";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col border border-line p-6 transition-colors duration-150 hover:bg-paper-2"
    >
      {project.cover && (
        <Image src={project.cover} alt="" width={1200} height={750} className="mb-6 aspect-[16/10] w-full border border-line object-cover" />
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
        Read case study <span aria-hidden>→</span>
      </span>
    </Link>
  );
}
