// field notes index. lists the posts, newest first.

import Link from "next/link";
import { getAllNotes } from "@/lib/notes";

export const metadata = {
  title: "field notes // your brand",
  description: "build logs and the long versions, in voice.",
};

export default function NotesIndex() {
  const notes = getAllNotes();
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-20 sm:px-10">
      <p className="font-mono text-sm text-scorch">$ cat /field-notes</p>
      <h1 className="mt-3 font-display text-5xl text-bone sm:text-6xl">
        field <span className="italic text-ember">notes</span>
      </h1>
      <p className="mt-3 font-mono text-sm text-bone/50">
        // the long versions. build logs, receipts, the parts nobody shows.
      </p>

      <div className="mt-12 flex flex-col">
        {notes.map((n) => (
          <Link
            key={n.slug}
            href={`/notes/${n.slug}`}
            className="group border-t border-blood/40 py-6 last:border-b"
          >
            <div className="flex items-center gap-3 font-mono text-xs text-bone/40">
              <span className="text-scorch">// {n.angle}</span>
              {n.readTime && <span>· {n.readTime}</span>}
              {n.date && <span>· {n.date}</span>}
            </div>
            <h2 className="mt-2 font-display text-2xl text-bone group-hover:text-ember">
              {n.title}
            </h2>
            <p className="mt-2 font-mono text-sm leading-relaxed text-bone/55">
              {n.description}
            </p>
          </Link>
        ))}
      </div>

      <Link href="/" className="mt-12 inline-block font-mono text-sm text-ember hover:text-scorch">
        cd ~ <span className="text-scorch">→</span>
      </Link>
    </main>
  );
}
