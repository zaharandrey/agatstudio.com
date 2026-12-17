import type { Dictionary } from "@/lib/i18n/get-dictionary";

// Structural, locale-independent facts about each project (slug for
// routing, pillar for color-coding, cover art gradient, screenshots, live
// link). The translated copy (title, summary, challenge, etc.) lives in
// dict.projects, matched by array index — both arrays must stay in the
// same order.
//
// `image` and `gallery` are paths under /public. A project without an
// image falls back to the generated CoverArt gradient.

export type ProjectMeta = {
  slug: string;
  pillar: "build" | "create" | "agents" | "grow" | "erp";
  cover: { from: string; to: string; pattern: "strata" | "grid" | "wave" | "dot" };
  image?: string;
  gallery?: string[];
  liveUrl?: string;
  stack: string[];
};

export const projectsMeta: ProjectMeta[] = [
  {
    slug: "stalcraft",
    pillar: "build",
    cover: { from: "#1a1815", to: "#0b0b0a", pattern: "grid" },
    image: "/work/stalcraft/cover.jpg",
    gallery: ["/work/stalcraft/calculator.jpg"],
    liveUrl: "https://stalcraft.vercel.app/uk/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "UA / EN / DE / PL"],
  },
  {
    slug: "trofey",
    pillar: "build",
    cover: { from: "#151a17", to: "#0b0b0a", pattern: "wave" },
    image: "/work/trofey/cover.jpg",
    gallery: ["/work/trofey/catalog.jpg"],
    liveUrl: "https://trofey.vercel.app",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "agat-jewelry",
    pillar: "erp",
    cover: { from: "#241a12", to: "#0b0b0a", pattern: "dot" },
    stack: ["Odoo 19", "Python", "Docker", "Checkbox / ПРРО"],
  },
  {
    slug: "eko-systema",
    pillar: "build",
    cover: { from: "#1c150f", to: "#0b0b0a", pattern: "strata" },
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "havryliuk-clinic",
    pillar: "build",
    cover: { from: "#18161a", to: "#0b0b0a", pattern: "dot" },
    image: "/work/havryliuk-clinic/cover.svg",
    stack: ["Astro", "CSS design tokens", "UA / EN"],
  },
];

export type LocalizedProject = ProjectMeta & Dictionary["projects"][number];

export function getProjects(dict: Dictionary): LocalizedProject[] {
  return projectsMeta.map((meta, i) => ({ ...meta, ...dict.projects[i] }));
}

export function getProjectBySlug(dict: Dictionary, slug: string): LocalizedProject | undefined {
  return getProjects(dict).find((p) => p.slug === slug);
}
