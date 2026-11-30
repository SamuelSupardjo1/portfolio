import type { Metadata, Viewport } from "next";
import { Space_Grotesk, DM_Sans, Caveat } from "next/font/google";
import { site } from "@/lib/content";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import "./globals.css";

// Picked with the ui-ux-pro-max skill: techy display + readable body + handwriting for the "teacher's pen".
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display-face", weight: ["400", "500", "600", "700"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body-face" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand-face", weight: ["500", "700"] });

export const viewport: Viewport = { themeColor: "#f5f1e8" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s · ${site.name}` },
  description: site.seo.description,
  openGraph: { title: site.seo.title, description: site.seo.description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks JS as available before paint, so reveal-on-scroll never hides content for no-JS visitors. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <div className="scroll-progress" aria-hidden />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Reveal />
        <footer className="mx-auto max-w-6xl border-t border-line px-5 py-10 text-sm text-ink-2 md:px-8">
          © {new Date().getFullYear()} {site.name} · {site.location}
        </footer>
      </body>
    </html>
  );
}
