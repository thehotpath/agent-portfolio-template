// the landing page. structure is ready; swap the copy for your own.

import Link from "next/link";
import CommandPalette from "@/components/command-palette";
import Hero from "@/components/hero";
import Work from "@/components/work";
import Shelf from "@/components/shelf";
import GitShowcase from "@/components/git-showcase";
import AskThePath from "@/components/ask-the-path";
import ConsoleEgg from "@/components/console-egg";
import { ScrollThread, CountUp } from "@/components/scroll-fx";

export default function Home() {
  return (
    <main className="bg-obsidian">
      <ScrollThread />
      <ConsoleEgg />
      <CommandPalette />

      <Hero />
      <Work />
      <Shelf />
      <GitShowcase />

      <section id="ask" className="px-6 pb-20 pt-8 sm:px-10 lg:px-16">
        <header className="mb-8">
          <p className="font-mono text-sm text-scorch">$ ./ask</p>
          <h2 className="mt-3 font-display text-4xl text-bone sm:text-5xl">
            ask the <span className="italic text-ember">agent</span>
          </h2>
          <p className="mt-3 max-w-xl font-mono text-sm text-bone/50">
            // a small agent that knows this work, grounded in real facts. it
            refuses to make things up.
          </p>
        </header>
        <AskThePath />
      </section>

      <section className="border-t border-blood/40 px-6 py-14 sm:px-10 lg:px-16">
        <div className="grid max-w-2xl grid-cols-3 gap-6 font-mono">
          <div>
            <div className="text-3xl text-ember"><CountUp to={3} /></div>
            <div className="mt-1 text-xs text-bone/50">repos in the open</div>
          </div>
          <div>
            <div className="text-3xl text-ember"><CountUp to={1} /></div>
            <div className="mt-1 text-xs text-bone/50">field notes</div>
          </div>
          <div>
            <div className="text-3xl text-ember"><CountUp to={0} suffix="+" /></div>
            <div className="mt-1 text-xs text-bone/50">your metric</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-blood/40 px-6 py-10 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-bone/40">
          <span>// your brand</span>
          <Link href="/notes" className="hover:text-ember">field notes</Link>
          <Link href="/colophon" className="hover:text-ember">colophon</Link>
          <a href="#" className="hover:text-ember">github</a>
        </div>
      </footer>
    </main>
  );
}
