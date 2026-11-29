import * as icons from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import type { skills as Skills } from "@/lib/content";

type Group = (typeof Skills)[number];
type Item = Group["items"][number];

const CARD_REM = 17; // card width + spacing, used to work out how many copies fill a row
const ROW_REM = 170; // widest screen we expect (~2700px): half the track must be at least this wide

// Hand-drawn icons for techniques that have no brand logo (24x24, stroke style).
const CUSTOM: Record<string, React.ReactNode> = {
  // document + magnifier: retrieve text, then generate
  rag: (
    <>
      <path d="M6 3h8l4 4v6" />
      <path d="M14 3v4h4" />
      <path d="M6 3v18h6" />
      <path d="M9 9h5M9 12h3" />
      <circle cx="16.5" cy="17.5" r="3" />
      <path d="M18.7 19.7 21 22" />
    </>
  ),
  // ranked result bars, longest first
  ranking: (
    <>
      <path d="M4 5h16M4 10h12M4 15h8M4 20h4" />
    </>
  ),
};

function Logo({ item }: { item: Item }) {
  if (item.icon?.startsWith("/")) {
    // Full-colour brand file: grey like the other logos until hover, then its real colours.
    // eslint-disable-next-line @next/next/no-img-element -- tiny local SVG, no optimisation needed
    return <img src={item.icon} alt="" aria-hidden className="size-8 brightness-[0.45] grayscale transition-[filter] duration-300 group-hover/card:brightness-100 group-hover/card:grayscale-0" />;
  }
  const custom = item.icon?.startsWith("custom:") ? CUSTOM[item.icon.slice(7)] : undefined;
  if (custom) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="size-8 fill-none stroke-ink stroke-[1.8] transition-[stroke] duration-300 [stroke-linecap:round] [stroke-linejoin:round] group-hover/card:stroke-pen">
        {custom}
      </svg>
    );
  }
  const icon = item.icon ? (icons as unknown as Record<string, SimpleIcon | undefined>)[item.icon] : undefined;
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="size-8 fill-ink transition-[fill] duration-300 group-hover/card:fill-[var(--brand)]" style={{ "--brand": `#${icon.hex}` } as React.CSSProperties}>
        <path d={icon.path} />
      </svg>
    );
  }
  // No brand logo: a monogram, like an ID photo placeholder.
  const initials = item.name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return <span className="font-display text-xl font-bold text-ink transition-colors duration-300 group-hover/card:text-pen">{initials}</span>;
}

function Card({ item, group, no, hidden }: { item: Item; group: string; no: string; hidden?: boolean }) {
  return (
    <li className="shrink-0 pr-4" aria-hidden={hidden || undefined}>
      <article className="group/card relative flex w-64 flex-col border border-line bg-paper p-4 pt-5 transition-all duration-300 ease-[var(--ease-pen)] hover:-translate-y-1.5 hover:-rotate-1 hover:border-ink">
        {/* lanyard slot */}
        <span aria-hidden className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full border border-line bg-paper-2" />
        <header className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.14em] text-ink-2">
          <span>{group}</span>
          <span className="tabular-nums">ID {no}</span>
        </header>
        <div className="mt-3 flex items-center gap-3">
          <div className="grid size-14 shrink-0 place-items-center border border-line bg-paper-2">
            <Logo item={item} />
          </div>
          <div className="min-w-0">
            <p className="text-[0.65rem] uppercase tracking-[0.14em] text-ink-2">Name</p>
            <h4 className="truncate font-display text-lg leading-tight">{item.name}</h4>
          </div>
        </div>
        {/* barcode strip */}
        <span aria-hidden className="mt-4 h-3 w-full bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_1px,transparent_1px_3px,var(--color-ink)_3px_5px,transparent_5px_6px,var(--color-ink)_6px_7px,transparent_7px_10px)] opacity-60" />
      </article>
    </li>
  );
}

/** One row per group, gliding left to right. Pauses on hover/focus; static and scrollable under reduced motion. */
export function SkillCards({ groups }: { groups: Group[] }) {
  let n = 0;
  return (
    <div className="space-y-8">
      {groups.map((g, gi) => {
        const numbered = g.items.map((item) => ({ item, no: String(++n).padStart(2, "0") }));
        // Repeat the set until half the track is wider than any screen, then render it twice for a seamless loop.
        const copies = Math.max(1, Math.ceil(ROW_REM / (numbered.length * CARD_REM)));
        const half = Array.from({ length: copies }, () => numbered).flat();
        return (
          <div key={g.group}>
            <h3 className="eyebrow mx-auto max-w-6xl px-5 md:px-8">{g.group}</h3>
            {/* Full-bleed row: runs edge to edge of the window, fading out at both sides. */}
            <div className="skill-row group/row mt-3 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
              <ul className="skill-track flex w-max" style={{ animationDuration: `${half.length * (5 + gi)}s` }}>
                {half.map(({ item, no }, i) => (
                  <Card key={`a${i}`} item={item} group={g.group} no={no} hidden={i >= numbered.length} />
                ))}
                {half.map(({ item, no }, i) => (
                  <Card key={`b${i}`} item={item} group={g.group} no={no} hidden />
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
