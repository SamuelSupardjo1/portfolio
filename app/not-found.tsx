import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 md:px-8">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-5xl">This page is not in the syllabus.</h1>
      <p className="mt-6 text-ink-2">The link may be old or mistyped.</p>
      <Link href="/" className="link mt-8 inline-block">
        ← Back to the homepage
      </Link>
    </section>
  );
}
