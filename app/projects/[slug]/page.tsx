import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, linkLabels } from "@/lib/content";
import { Tag } from "@/components/Section";
import { BrowserFrame } from "@/components/BrowserFrame";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const links = Object.entries(project.links).filter(([, href]) => href);

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 lg:py-24">
      <Link href="/#work" className="link text-sm">
        ← Back to work
      </Link>
      <p className="eyebrow mt-10">
        {project.role}
        {project.year ? ` · ${project.year}` : ""}
      </p>
      <h1 className="mt-3 text-5xl">{project.title}</h1>
      <p className="mt-6 text-lg text-ink-2">{project.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech">
        {project.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </ul>
      {links.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-6 text-sm">
          {links.map(([key, href]) => (
            <li key={key}>
              <a href={href} target="_blank" rel="noreferrer" className="link">
                {linkLabels[key] ?? key} <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {project.cover && project.coverStyle === "browser" && (
        <div className="mt-12">
          <BrowserFrame src={project.cover} alt={`Screenshot of ${project.title}`} sizes="(min-width: 768px) 48rem, 100vw" priority />
        </div>
      )}
      {project.cover && project.coverStyle !== "browser" && (
        <Image src={project.cover} alt={`Screenshot of ${project.title}`} width={1600} height={1000} className="mt-12 w-full border border-line" />
      )}
      <div className="prose-case mt-4 max-w-[65ch]" dangerouslySetInnerHTML={{ __html: project.html }} />
    </article>
  );
}
