import Link from "next/link";
import { site } from "@/lib/content";

const links = [
  { href: "/#approach", label: "How I work", wide: true },
  { href: "/#experience", label: "Experience" },
  { href: "/#stage", label: "On stage", wide: true },
  { href: "/#work", label: "Work" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-1.5 md:px-8">
        <Link href="/" className="inline-flex min-h-11 min-w-0 items-center truncate font-display text-base font-semibold sm:text-lg">
          {site.name}
        </Link>
        <ul className="ml-auto flex shrink-0 gap-3 text-[0.8125rem] text-ink-2 sm:gap-6 sm:text-sm">
          {links.map((l) => (
            <li key={l.href} className={l.wide ? "hidden sm:block" : ""}>
              <Link href={l.href} className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors duration-150 hover:text-pen">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
