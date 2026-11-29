import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";
import { site as rawSite } from "@/content/site";
import { stats as rawStats } from "@/content/stats";
import { experience as rawExperience } from "@/content/experience";
import { focus as rawFocus } from "@/content/focus";
import { skills as rawSkills } from "@/content/skills";
import { events as rawEvents } from "@/content/events";
import { toMonthIndex } from "@/lib/duration";

// Validation runs at build time: a typo in content/ fails the build with a readable message.
const optionalUrl = z.union([z.literal(""), z.url()]);
const ym = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use "YYYY-MM"');
const section = z.object({ title: z.string(), subtitle: z.string(), note: z.string() });

const siteSchema = z.object({
  name: z.string().min(1),
  role: z.string(),
  headline: z.string().min(1),
  intro: z.string(),
  location: z.string(),
  availability: z.string(),
  email: z.union([z.literal(""), z.email()]),
  photo: z.string(),
  url: z.url(),
  socials: z.array(z.object({ label: z.string(), href: optionalUrl })),
  contactTopics: z.array(z.string()).default([]),
  education: z.array(
    z.object({
      school: z.string(),
      program: z.string(),
      years: z.string(),
      progress: z.object({ start: ym, end: ym }).optional(),
      logo: z.string().optional(),
      image: z.string().optional(),
      alt: z.string().default(""),
      imageHref: z.string().optional(),
      highlights: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string().startsWith("/") })).default([]),
    }),
  ),
  sections: z.object({
    work: section,
    experience: section,
    approach: section,
    toolkit: section,
    education: section,
    stage: section,
    contact: section,
  }),
  seo: z.object({ title: z.string(), description: z.string() }),
});

const experienceSchema = z.array(
  z.object({
    start: ym,
    end: z.union([ym, z.literal("present")]),
    slug: z.string().regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and dashes"),
    role: z.string(),
    org: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).optional(),
    image: z.string().optional(),
    alt: z.string().default(""),
  }),
);

function parse<T>(schema: z.ZodType<T>, data: unknown, file: string): T {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  return result.data;
}

const parsedSite = parse(siteSchema, rawSite, "content/site.ts");
export const site = { ...parsedSite, socials: parsedSite.socials.filter((s) => s.href) };

export const stats = parse(
  z.array(z.object({ value: z.string(), label: z.string(), source: z.string() })),
  rawStats,
  "content/stats.ts",
);
export const focus = parse(
  z.array(z.object({ title: z.string(), body: z.string(), image: z.string().optional(), alt: z.string().default(""), fit: z.enum(["cover", "contain"]).default("cover"), href: z.string().optional() })),
  rawFocus,
  "content/focus.ts",
);
const parsedSkills = parse(
  z.array(
    z.object({
      group: z.string(),
      items: z.array(z.object({ name: z.string().min(1), icon: z.string().optional() })),
    }),
  ),
  rawSkills,
  "content/skills.ts",
);
export const events = parse(
  z.array(z.object({ date: ym.optional(), title: z.string(), detail: z.string(), image: z.string().optional(), alt: z.string().default(""), link: optionalUrl.optional(), page: z.string().startsWith("/").optional() })),
  rawEvents,
  "content/events.ts",
).sort((a, b) => (b.date ? toMonthIndex(b.date) : -1) - (a.date ? toMonthIndex(a.date) : -1));

// Markdown comes from our own repo, so rendering it as HTML is safe. TODO comments are stripped so they never ship.
const renderMarkdown = (md: string) => marked.parse(md.replace(/<!--[\s\S]*?-->/g, ""), { async: false });

// Full story for each experience lives in content/experience/<slug>.md (optional).
const experienceDir = path.join(process.cwd(), "content/experience");
const parsedExperience = parse(experienceSchema, rawExperience, "content/experience.ts");
const dupe = parsedExperience.find((e, i) => parsedExperience.findIndex((o) => o.slug === e.slug) !== i);
if (dupe) throw new Error(`Invalid content in content/experience.ts: slug "${dupe.slug}" is used twice`);

export const experience = parsedExperience
  .map((e) => {
    const file = path.join(experienceDir, `${e.slug}.md`);
    const html = fs.existsSync(file) ? renderMarkdown(fs.readFileSync(file, "utf8")) : "";
    return { ...e, html };
  })
  .sort((a, b) => toMonthIndex(b.start) - toMonthIndex(a.start));

// Projects: one Markdown file per project in content/projects. Filename = URL slug.
const projectSchema = z.object({
  title: z.string().min(1),
  year: z.number().int().optional(),
  role: z.string(),
  summary: z.string().min(1),
  tags: z.array(z.string()).default([]),
  cover: z.string().default(""),
  // "browser" = web app screenshot: shown whole in a browser frame instead of cropped.
  coverStyle: z.enum(["crop", "browser"]).default("crop"),
  featured: z.boolean().default(false),
  order: z.number().default(99),
  draft: z.boolean().default(false),
  links: z
    .object({ live: optionalUrl, repo: optionalUrl, figma: optionalUrl, paper: optionalUrl, post: optionalUrl, video: optionalUrl })
    .partial()
    .default({}),
});

export type Project = z.infer<typeof projectSchema> & { slug: string; html: string };

const projectsDir = path.join(process.cwd(), "content/projects");

export const projects: Project[] = fs
  .readdirSync(projectsDir)
  .filter((f) => f.endsWith(".md"))
  .map((file) => {
    const { data, content } = matter(fs.readFileSync(path.join(projectsDir, file), "utf8"));
    const meta = parse(projectSchema, data, `content/projects/${file}`);
    return { ...meta, slug: file.replace(/\.md$/, ""), html: renderMarkdown(content) };
  })
  .filter((p) => !p.draft)
  .sort((a, b) => a.order - b.order);

export const linkLabels: Record<string, string> = { live: "Live site", repo: "Source code", figma: "Design file", paper: "Paper", post: "LinkedIn post", video: "Demo video" };

export const skills = parsedSkills;
