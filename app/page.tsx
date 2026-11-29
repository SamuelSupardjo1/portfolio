import Image from "next/image";
import Link from "next/link";
import { site, stats, projects, experience, focus, skills, events } from "@/lib/content";
import { formatMonth } from "@/lib/duration";
import { Ago, Duration, StudyProgress } from "@/components/LiveTime";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillCards } from "@/components/SkillCards";
import { ImageLink } from "@/components/ImageLink";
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
  const linkedIn = site.socials.find((so) => so.label === "LinkedIn")?.href;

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
              {linkedIn ? (
                <ImageLink href={linkedIn} label="LinkedIn" description={`${site.name} on LinkedIn`}>
                  <Image src={site.photo} alt={`Portrait of ${site.name}`} width={640} height={800} priority sizes="(min-width: 1024px) 20rem, 9rem" className="aspect-[4/5] w-full object-cover" />
                </ImageLink>
              ) : (
                <Image src={site.photo} alt={`Portrait of ${site.name}`} width={640} height={800} priority sizes="(min-width: 1024px) 20rem, 9rem" className="aspect-[4/5] w-full object-cover" />
              )}
              <figcaption className="pen-note mt-3 hidden text-center text-xl lg:block">
                {site.name}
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

      {focus.length > 0 && (
        <Section id="approach" copy={s.approach}>
          <ul data-stagger className="grid gap-px border border-line bg-line md:grid-cols-3">
            {focus.map((f) => (
              <li key={f.title} className="group bg-paper p-6">
                {f.image &&
                  (f.href ? (
                    <ImageLink href={f.href} label="Read more" description={f.title} className="mb-6">
                      <Image src={f.image} alt={f.alt} width={900} height={675} sizes="(min-width: 768px) 30vw, 100vw" className={`aspect-[4/3] w-full border border-line ${f.fit === "contain" ? "bg-paper-2 object-contain p-2" : "object-cover"} transition-transform duration-500 ease-[var(--ease-pen)] group-hover:-rotate-1 group-hover:scale-[1.03]`} />
                    </ImageLink>
                  ) : (
                    <div className="mb-6"><Image src={f.image} alt={f.alt} width={900} height={675} sizes="(min-width: 768px) 30vw, 100vw" className={`aspect-[4/3] w-full border border-line ${f.fit === "contain" ? "bg-paper-2 object-contain p-2" : "object-cover"} transition-transform duration-500 ease-[var(--ease-pen)] group-hover:-rotate-1 group-hover:scale-[1.03]`} /></div>
                  ))}
                <h3 className="text-2xl">{f.title}</h3>
                <p className="mt-3 text-ink-2">{f.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {experience.length > 0 && (
        <Section id="experience" copy={s.experience}>
          <ol data-stagger className="relative ml-1.5 border-l-2 border-line pl-6 sm:pl-10">
            {experience.map((e) => (
              <li key={`${e.org}-${e.role}`} className="group relative grid gap-2 py-7 first:pt-1 md:grid-cols-[11rem_1fr_12rem] md:gap-8">
                {/* Timeline dot on the line; current roles get a filled, pulsing dot. */}
                <span aria-hidden className="absolute -left-[31px] top-8 size-3 group-first:top-2 sm:-left-[47px]">
                  {e.end === "present" && <span className="absolute inset-0 animate-ping rounded-full bg-pen opacity-50" />}
                  <span className={`absolute inset-0 rounded-full border-2 border-pen transition-transform duration-300 group-hover:scale-150 ${e.end === "present" ? "bg-pen" : "bg-paper"}`} />
                </span>
                <p className="text-sm tabular-nums text-ink-2">
                  {formatMonth(e.start)} – {formatMonth(e.end)}
                  <br />
                  <span className="text-xs">
                    <Duration start={e.start} end={e.end} />
                  </span>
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
                  <ImageLink href={`/experience/${e.slug}`} label="Read more" description={`${e.role} at ${e.org}`} duplicate className="order-first self-start md:order-none">
                    <Image src={e.image} alt={e.alt} width={800} height={600} sizes="(min-width: 768px) 12rem, 100vw" className="h-auto max-h-80 w-full border border-line object-cover transition-transform duration-500 ease-[var(--ease-pen)] group-hover:scale-[1.03]" />
                  </ImageLink>
                )}
              </li>
            ))}
          </ol>
        </Section>
      )}

      {events.length > 0 && (
        <Section id="stage" copy={s.stage} reverse>
          {/* Event tickets: photo, perforated tear line, then a stub with the date stamp. Different on purpose from the Experience timeline. */}
          <ul data-stagger className="grid gap-6 md:grid-cols-2">
            {events.map((ev) => (
              <li key={ev.title}>
                <article className="group relative flex h-full flex-col border border-line bg-paper transition-all duration-300 ease-[var(--ease-pen)] hover:-translate-y-1 hover:rotate-[0.6deg] hover:border-ink">
                  {ev.image ? (
                    ev.link || ev.page ? (
                      <ImageLink href={(ev.link || ev.page)!} label={ev.link ? "Read the post" : "Read more"} description={ev.title} duplicate={!!ev.link} className="overflow-hidden">
                        <Image src={ev.image} alt={ev.alt} width={1200} height={800} sizes="(min-width: 1024px) 28rem, (min-width: 768px) 45vw, 100vw" className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-[var(--ease-pen)] group-hover:scale-105" />
                      </ImageLink>
                    ) : (
                      <div className="overflow-hidden"><Image src={ev.image} alt={ev.alt} width={1200} height={800} sizes="(min-width: 1024px) 28rem, (min-width: 768px) 45vw, 100vw" className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-[var(--ease-pen)] group-hover:scale-105" /></div>
                    )
                  ) : (
                    <div aria-hidden className="grid aspect-[3/2] place-items-center bg-paper-2">
                      <span className="pen-note text-4xl">On stage</span>
                    </div>
                  )}
                  {/* tear line with notches */}
                  <div aria-hidden className="relative h-0 border-t-2 border-dashed border-line">
                    <span className="absolute -left-[9px] -top-[9px] size-4 rounded-full border border-line bg-paper [clip-path:inset(0_0_0_50%)]" />
                    <span className="absolute -right-[9px] -top-[9px] size-4 rounded-full border border-line bg-paper [clip-path:inset(0_50%_0_0)]" />
                  </div>
                  <div className="flex flex-1 gap-5 p-5">
                    <div className="flex w-16 shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-line pr-5 text-center">
                      {ev.date ? (
                        <>
                          <span className="text-xs uppercase tracking-[0.14em] text-pen">{formatMonth(ev.date).split(" ")[0]}</span>
                          <span className="font-display text-2xl font-semibold leading-none tabular-nums">{ev.date.slice(0, 4)}</span>
                        </>
                      ) : (
                        <span className="text-xs uppercase tracking-[0.14em] text-pen">Various</span>
                      )}
                    </div>
                    <div className="flex min-w-0 flex-col">
                      {ev.date && (
                        <p className="eyebrow">
                          <Ago ym={ev.date} />
                        </p>
                      )}
                      <h3 className="mt-1 text-xl leading-snug">{ev.title}</h3>
                      <p className="mt-2 text-sm text-ink-2">{ev.detail}</p>
                      {ev.link && (
                        <a href={ev.link} target="_blank" rel="noreferrer" className="link mt-auto inline-block pt-3 text-sm">
                          Read the post <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Section>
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

      {skills.length > 0 && (
        // Full-bleed section (not <Section>): centred title, card rows run edge to edge.
        <section id="toolkit" aria-labelledby="toolkit-title" className="overflow-hidden">
          <div className="mx-auto max-w-6xl border-t border-line px-5 pt-16 md:px-8 lg:pt-24">
            <header data-reveal className="text-center">
              <h2 id="toolkit-title" className="text-4xl sm:text-5xl">
                {s.toolkit.title}
              </h2>
              {s.toolkit.subtitle && <p className="mx-auto mt-3 max-w-[50ch] text-ink-2">{s.toolkit.subtitle}</p>}
              {s.toolkit.note && <p className="pen-note pen-wiggle mt-4 -rotate-2">{s.toolkit.note}</p>}
            </header>
          </div>
          <div className="mt-12">
            <SkillCards groups={skills} />
          </div>
          <div className="pb-16 lg:pb-24" />
        </section>
      )}

      {site.education.length > 0 && (
        <Section id="education" copy={s.education}>
          {/* Side by side: photo on top, the institution's logo pinned over its bottom edge like a badge. */}
          <ol data-stagger className="grid items-stretch gap-6 md:grid-cols-2">
            {site.education.map((ed) => (
              <li key={ed.school} className="group flex flex-col border border-line bg-paper">
                <div className="relative">
                  {ed.image && (
                    <div className="overflow-hidden border-b border-line">
                      {ed.imageHref ? (
                        <ImageLink href={ed.imageHref} label={ed.imageHref.startsWith("http") ? "Read the post" : "Read more"} description={ed.school}>
                          <Image src={ed.image} alt={ed.alt} width={1200} height={800} sizes="(min-width: 768px) 30rem, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-pen)] group-hover:scale-105" />
                        </ImageLink>
                      ) : (
                        <Image src={ed.image} alt={ed.alt} width={1200} height={800} sizes="(min-width: 768px) 30rem, 100vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-pen)] group-hover:scale-105" />
                      )}
                    </div>
                  )}
                  <div className={`${ed.image ? "absolute -bottom-10 left-6" : "ml-6 mt-6"} grid size-20 place-items-center border border-line bg-paper p-2 transition-transform duration-300 ease-[var(--ease-pen)] group-hover:-rotate-3`}>
                    {ed.logo ? (
                      <Image src={ed.logo} alt={`${ed.school} logo`} width={160} height={160} unoptimized={ed.logo.endsWith(".svg")} className="h-full w-full object-contain" />
                    ) : (
                      <span aria-hidden className="font-display text-2xl font-bold text-pen">
                        {ed.school.replace(/^SMA\s+/, "").split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </span>
                    )}
                  </div>
                </div>
                <div className={`flex flex-1 flex-col p-6 md:p-8 ${ed.image ? "pt-14 md:pt-14" : ""}`}>
                  <p className="eyebrow tabular-nums">{ed.years}</p>
                  <h3 className="mt-2 text-3xl">{ed.school}</h3>
                  <p className="mt-1 text-ink-2">{ed.program}</p>
                  {ed.progress && (
                    <div className="mt-6">
                      <StudyProgress start={ed.progress.start} end={ed.progress.end} />
                    </div>
                  )}
                  {ed.highlights.length > 0 && (
                    <ul className="mt-6 space-y-2 text-sm text-ink-2">
                      {ed.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden className="text-pen">–</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                  {ed.links.length > 0 && <div className="h-6 shrink-0" aria-hidden />}
                  {ed.links.length > 0 && (
                    <ul className="mt-auto divide-y divide-line border-t border-line text-sm">
                      {ed.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="group/link flex min-h-11 items-center justify-between gap-4 py-2 transition-colors duration-150 hover:text-pen">
                            {l.label}
                            <span aria-hidden className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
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
              <div className="@container mt-12 border-t border-line pt-8">
                <a href={`mailto:${site.email}`} className="link font-display whitespace-nowrap text-[clamp(1rem,6cqi,2.5rem)]">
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
