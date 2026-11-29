type Copy = { title: string; subtitle: string; note: string };

/** Lesson-plan layout: title and pen note in the margin; content on the right. */
export function Section({ id, copy, children }: { id: string; copy: Copy; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl border-t border-line px-5 py-16 md:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <header data-reveal className="lg:col-span-3">
          <h2 id={`${id}-title`} className="text-3xl">
            {copy.title}
          </h2>
          {copy.subtitle && <p className="mt-3 max-w-[40ch] text-ink-2">{copy.subtitle}</p>}
          {copy.note && <p className="pen-note pen-wiggle mt-6 -rotate-2">{copy.note}</p>}
        </header>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <li className="rounded-full border border-line px-3 py-0.5 text-xs text-ink-2">{children}</li>;
}
