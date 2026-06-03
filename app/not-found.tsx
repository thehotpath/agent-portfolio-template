// terminal 404. a dead end, turned into a brand moment.

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-start justify-center gap-4 px-6 sm:px-10 lg:px-16">
      <p className="font-mono text-sm text-ember">error: path not found</p>
      <h1 className="font-display text-5xl text-bone sm:text-6xl">
        wrong <span className="italic text-ember">turn</span>
      </h1>
      <p className="font-mono text-sm text-bone/50">
        // this route doesn't exist. the good ones are back home.
      </p>
      <Link href="/" className="mt-4 font-mono text-sm text-ember hover:text-scorch">
        $ cd ~ <span className="text-scorch">→</span>
      </Link>
    </main>
  );
}
