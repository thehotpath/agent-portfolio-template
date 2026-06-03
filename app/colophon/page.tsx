// the colophon. how this was built. edit the rows to match your stack.

import Link from "next/link";

export const metadata = {
  title: "colophon // agent portfolio template",
  description: "how this site was built: the stack, the agent, the tokens.",
};

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-blood/40 py-4 sm:flex-row sm:gap-6">
      <span className="w-40 shrink-0 font-mono text-xs text-scorch">{k}</span>
      <span className="font-mono text-sm text-bone/70">{v}</span>
    </div>
  );
}

export default function Colophon() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-20 sm:px-10">
      <p className="font-mono text-sm text-scorch">$ cat /colophon</p>
      <h1 className="mt-3 font-display text-5xl text-bone sm:text-6xl">
        how this was <span className="italic text-ember">built</span>
      </h1>
      <p className="mt-3 font-mono text-sm text-bone/50">// the receipt. no black box.</p>

      <div className="mt-10">
        <Row k="framework" v="next.js (app router) + typescript" />
        <Row k="styling" v="tailwind v4, custom tokens only" />
        <Row k="the agent" v="anthropic api on a route handler, grounded, streaming" />
        <Row k="content" v="markdown field notes, rendered at build time" />
        <Row k="data" v="github api for the repo cards (hourly ISR, static fallback)" />
        <Row k="motion" v="vanilla scroll + intersection observer, reduced-motion guarded" />
        <Row k="template" v="built from the agent-portfolio template" />
      </div>

      <div className="mt-10 flex gap-6 border-t border-blood/40 pt-6 font-mono text-sm">
        <Link href="/notes" className="text-ember hover:text-scorch">field notes</Link>
        <Link href="/" className="text-bone/50 hover:text-ember">cd ~</Link>
      </div>
    </main>
  );
}
