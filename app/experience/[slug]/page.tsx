import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experience } from "@/lib/content";
import { formatMonth } from "@/lib/duration";
import { Duration } from "@/components/LiveTime";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
// "present" durations are computed at build; refresh daily so they stay correct.
export const revalidate = 86400;

export function generateStaticParams() {
  return experience.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = experience.find((x) => x.slug === slug);
  return e ? { title: `${e.role}, ${e.org}`, description: e.summary } : {};
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const e = experience.find((x) => x.slug === slug);
  if (!e) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 lg:py-24">
      <Link href="/#experience" className="link text-sm">
        ← Back to experience
      </Link>
      <p className="eyebrow mt-10 tabular-nums">
        {formatMonth(e.start)} – {formatMonth(e.end)} · <Duration start={e.start} end={e.end} />
      </p>
      <h1 className="mt-3 text-5xl">{e.role}</h1>
      <p className="mt-3 text-lg font-medium">{e.org}</p>
      <p className="mt-6 text-lg text-ink-2">{e.summary}</p>
      {e.image && <Image src={e.image} alt={e.alt} width={1600} height={1200} priority className="mx-auto mt-12 block h-auto max-h-[40rem] w-auto max-w-full border border-line" />}
      <div className="prose-case mt-4" dangerouslySetInnerHTML={{ __html: e.html }} />
    </article>
  );
}
