import Image from "next/image";
import Link from "next/link";
import { site, stats, projects, experience, focus, skills, events } from "@/lib/content";
import { formatDuration, formatMonth } from "@/lib/duration";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { CopyEmail } from "@/components/CopyEmail";

// "present" durations are computed at build; refresh daily so they stay correct.
export const revalidate = 86400;

/** Text between *asterisks* gets the red-pen underline. */
function Marked({ text }: { text: string }) {
  return text.split("*").map((part, i) => (i % 2 ? <span key={i} className="pen-mark">{part}</span> : part));
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const s = site.sections;

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-14 md:px-8 lg:pb-24 lg:pt-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className={site.photo ? "lg:col-span-8" : "lg:col-span-11"}>
            <p className="eyebrow hero-in">{site.role}</p>
            <h1 className="hero-in mt-5 text-[length:var(--text-hero)] font-semibold [--d:120ms]">
              <Marked text={site.headline} />
            </h1>
            <p className="hero-in mt-8 max-w-[60ch] text-lg text-ink-2 [--d:260ms]">{site.intro}</p>
            <p className="hero-in mt-4 text-sm text-ink-2 [--d:340ms]">
              {site.location}
              {site.availability && <> · <span className="text-ink">{site.availability}</span></>}
            </p>
            <div className="hero-in mt-10 flex flex-wrap gap-4 [--d:420ms]">
              <a href="#work" className="group inline-flex min-h-11 items-center bg-ink px-6 text-paper transition-all duration-200 hover:-translate-y-0.5 hover:bg-pen">
                See my work <span aria-hidden className="ml-2 transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
              </a>
              {site.email && (
                <a href={`mailto:${site.email}`} className="link inline-flex min-h-11 items-center px-2">
                  {site.email}
                </a>
              )}
            </div>
          </div>
          {site.photo && (
            // Framed like a print clipped into the notebook, so the photo's own background doesn't clash with the paper.
            <figure className="photo-in order-first w-28 rotate-2 transition-transform duration-500 ease-[var(--ease-pen)] hover:-rotate-1 hover:scale-[1.02] border border-line bg-paper-2 p-1.5 sm:w-36 lg:order-none lg:col-span-4 lg:w-full lg:max-w-xs lg:justify-self-end lg:p-3">
              <Image src={site.photo} alt={`Portrait of ${site.name}`} width={640} height={800} priority sizes="(min-width: 1024px) 20rem, 9rem" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="pen-note mt-3 hidden text-center text-xl lg:block">
                {site.name.split(" ")[0]}, {site.location.split(",")[0]}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* Proof strip */}
      {stats.length > 0 && (
        <section aria-label="Highlights" className="border-y border-line bg-paper-2">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 md:px-8 lg:grid-cols-4">
            {stats.map((st) => (
              <div key={st.label} className="flex flex-col gap-1 py-8 pr-6">
                <dt className="text-sm text-ink-2">{st.label}</dt>
                <dd className="order-first font-display text-4xl">{st.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {featured.length > 0 && (
        <Section id="work" copy={s.work}>
          <ul data-stagger className="grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <li key={p.slug} className={i === 0 && featured.length % 2 === 1 ? "md:col-span-2" : ""}>
                <ProjectCard project={p} index={i} />
              </li>
            ))}
          </ul>
          {projects.length > featured.length && (
            <Link href="/projects" className="link mt-8 inline-block">
              All projects →
            </Link>
          )}
        </Section>
      )}

      {experience.length > 0 && (
        <Section id="experience" copy={s.experience}>
          <ol data-stagger className="divide-y divide-line border-y border-line">
            {experience.map((e) => (
              <li key={`${e.org}-${e.role}`} className="group grid gap-2 py-6 md:grid-cols-[11rem_1fr_12rem] md:gap-8">
                <p className="text-sm tabular-nums text-ink-2">
                  {formatMonth(e.start)} – {formatMonth(e.end)}
                  <br />
                  <span className="text-xs">{formatDuration(e.months)}</span>
                </p>
                <div>
                  <h3 className="text-xl">
                    <Link href={`/experience/${e.slug}`} className="transition-colors duration-150 hover:text-pen">
                      {e.role}
                    </Link>
                  </h3>
                  <p className="text-sm font-medium">{e.org}</p>
                  <p className="mt-2 max-w-[65ch] text-ink-2">{e.summary}</p>
                  {e.highlights && (
                    <ul className="mt-3 space-y-1 text-sm text-ink-2">
                      {e.highlights.map((h) => (
                        <li key={h} className="before:mr-2 before:text-pen before:content-['–']">
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link href={`/experience/${e.slug}`} className="link mt-3 inline-block text-sm" aria-label={`Read more about ${e.role} at ${e.org}`}>
                    Read more →
                  </Link>
                </div>
                {e.image && (
                  <Image src={e.image} alt={e.alt} width={800} height={600} sizes="(min-width: 768px) 12rem, 100vw" className="order-first aspect-[4/3] w-full border border-line object-cover transition-transform duration-500 ease-[var(--ease-pen)] group-hover:scale-[1.03] md:order-none" />
                )}
              </li>
            ))}
          </ol>
        </Section>
      )}

      {focus.length > 0 && (
        <Section id="approach" copy={s.approach}>
          <ul data-stagger className="grid gap-px border border-line bg-line md:grid-cols-3">
            {focus.map((f) => (
              <li key={f.title} className="group bg-paper p-6">
                {f.image && (
                  <Image src={f.image} alt={f.alt} width={900} height={675} sizes="(min-width: 768px) 30vw, 100vw" className="mb-6 aspect-[4/3] w-full border border-line object-cover transition-transform duration-500 ease-[var(--ease-pen)] group-hover:-rotate-1 group-hover:scale-[1.03]" />
                )}
                <h3 className="text-2xl">{f.title}</h3>
                <p className="mt-3 text-ink-2">{f.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {(skills.length > 0 || site.education.length > 0) && (
        <Section id="toolkit" copy={s.toolkit}>
          <div data-stagger className="grid gap-8 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="eyebrow">{g.group}</h3>
                <ul className="mt-3 space-y-1">
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
            {site.education.length > 0 && (
              <div className="sm:col-span-2">
                <h3 className="eyebrow">Education</h3>
                <ul className="mt-3 space-y-1">
                  {site.education.map((ed) => (
                    <li key={ed.school}>
                      <span className="font-medium">{ed.school}</span> · {ed.program} · <span className="text-ink-2 tabular-nums">{ed.years}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {events.length > 0 && (
        <Section id="stage" copy={s.stage}>
          <ul data-stagger className="space-y-8">
            {events.map((ev) => (
              <li key={ev.title} className="grid gap-1 md:grid-cols-[11rem_1fr] md:gap-8">
                <p className="text-sm tabular-nums text-ink-2">{ev.date ? formatMonth(ev.date) : ""}</p>
                <div>
                  <h3 className="text-xl">{ev.title}</h3>
                  <p className="mt-1 max-w-[65ch] text-ink-2">{ev.detail}</p>
                  {ev.link && (
                    <a href={ev.link} target="_blank" rel="noreferrer" className="link mt-2 inline-block text-sm">
                      Read the post <span aria-hidden>↗</span>
                    </a>
                  )}
                  {ev.image && (
                    <Image src={ev.image} alt={ev.alt} width={1200} height={800} sizes="(min-width: 1024px) 50vw, 100vw" className="mt-4 aspect-[3/2] w-full max-w-xl border border-line object-cover" />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="contact" copy={s.contact}>
        <div className="grid gap-12 md:grid-cols-[1fr_16rem] md:gap-16">
          <div>
            {site.contactTopics.length > 0 && (
              <>
                <h3 className="eyebrow">Good reasons to write</h3>
                <ul className="mt-4 space-y-2 text-lg">
                  {site.contactTopics.map((t) => (
                    <li key={t} className="flex gap-3">
                      <span aria-hidden className="text-pen">–</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {site.email && (
              <div className="mt-12 border-t border-line pt-8">
                <a href={`mailto:${site.email}`} className="link font-display text-2xl break-all sm:text-4xl">
                  {site.email}
                </a>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center bg-ink px-6 text-paper transition-colors duration-150 hover:bg-pen">
                    Send an email <span aria-hidden className="ml-2">→</span>
                  </a>
                  <CopyEmail email={site.email} />
                </div>
              </div>
            )}
          </div>
          <div>
            {site.socials.length > 0 && (
              <>
                <h3 className="eyebrow">Elsewhere</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {site.socials.map((so) => (
                    <li key={so.label}>
                      <a href={so.href} target="_blank" rel="noreferrer" className="group block min-h-11 py-3">
                        <span className="block font-medium transition-colors duration-150 group-hover:text-pen">{so.label}</span>
                        <span className="block text-sm break-all text-ink-2">
                          {so.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} <span aria-hidden>↗</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-6 text-sm text-ink-2">
              {site.location}
              <br />
              Jakarta time (WIB, UTC+7)
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
