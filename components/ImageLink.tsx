import Link from "next/link";

/**
 * Makes a picture clickable, with a small "Read more →" / "Read the post ↗" tag that slides in on hover.
 * duplicate: the same card already has a text link to this place, so keep the picture out of the tab order.
 */
export function ImageLink({
  href,
  label,
  description,
  duplicate,
  className = "",
  children,
}: {
  href: string;
  label: string;
  description: string;
  duplicate?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  const props = {
    className: `group/img relative block cursor-pointer ${className}`,
    "aria-label": `${label}: ${description}`,
    ...(duplicate ? { tabIndex: -1, "aria-hidden": true } : {}),
  };
  const inner = (
    <>
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-2 right-2 translate-y-1 bg-ink px-2.5 py-1 text-xs text-paper opacity-0 transition-all duration-200 group-hover/img:translate-y-0 group-hover/img:opacity-100 group-focus-visible/img:translate-y-0 group-focus-visible/img:opacity-100"
      >
        {label} {external ? "↗" : "→"}
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" {...props}>
      {inner}
    </a>
  ) : (
    <Link href={href} {...props}>
      {inner}
    </Link>
  );
}
