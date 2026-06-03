// field notes. read .mdx files from content/notes, parse frontmatter, render
// the markdown body. these posts are plain markdown (no jsx), so a small
// renderer is enough; no heavy mdx runtime needed.

import fs from "fs";
import path from "path";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "notes");

export type NoteMeta = {
  slug: string;
  title: string;
  date: string;
  angle: string;
  readTime: string;
  description: string;
};

export type Note = NoteMeta & { html: string };

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return { data, body: match[2] };
}

function files(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
}

export function getAllNotes(): NoteMeta[] {
  return files()
    .map((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), "utf-8");
      const { data } = parseFrontmatter(raw);
      return {
        slug: data.slug || file.replace(/\.(mdx|md)$/, ""),
        title: data.title || "untitled",
        date: data.date || "",
        angle: data.angle || "note",
        readTime: data.readTime || "",
        description: data.description || "",
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getNote(slug: string): Note | null {
  for (const file of files()) {
    const raw = fs.readFileSync(path.join(DIR, file), "utf-8");
    const { data, body } = parseFrontmatter(raw);
    const fileSlug = data.slug || file.replace(/\.(mdx|md)$/, "");
    if (fileSlug === slug) {
      return {
        slug: fileSlug,
        title: data.title || "untitled",
        date: data.date || "",
        angle: data.angle || "note",
        readTime: data.readTime || "",
        description: data.description || "",
        html: marked.parse(body, { async: false }) as string,
      };
    }
  }
  return null;
}
