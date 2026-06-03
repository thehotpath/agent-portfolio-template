// a single field note. renders the markdown body, styled via the .note class.

import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllNotes, getNote } from "@/lib/notes";

export function generateStaticParams() {
  return getAllNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return { title: "not found // your brand" };
  return { title: `${note.title} // your brand`, description: note.description };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-20 sm:px-10">
      <Link href="/notes" className="font-mono text-xs text-bone/50 hover:text-ember">
        <span className="text-scorch">←</span> field notes
      </Link>

      <div className="mt-6 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-scorch/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-bone/30" />
        <span className="ml-2 font-mono text-xs text-bone/40">
          // field notes / {note.angle}
        </span>
      </div>

      <h1 className="mt-4 font-display text-4xl leading-tight text-bone sm:text-5xl">
        {note.title}
      </h1>
      <p className="mt-3 font-mono text-xs text-bone/40">
        {note.date}
        {note.readTime ? ` · ${note.readTime}` : ""}
      </p>

      <article
        className="note mt-10"
        dangerouslySetInnerHTML={{ __html: note.html }}
      />

      <div className="mt-16 border-t border-blood/40 pt-6">
        <Link href="/#ask" className="font-mono text-sm text-ember hover:text-scorch">
          ask the agent yourself <span className="text-scorch">→</span>
        </Link>
      </div>
    </main>
  );
}
