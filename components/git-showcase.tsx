// the git showcase. an async server component: live repo cards, curated and
// ordered, enriched from the github api with hourly ISR and a static fallback.
// this is the section an ai-dev reviewer trusts most, because it's live.

import { getRepos, LANG_COLOR } from "@/lib/repos";

export default async function GitShowcase() {
  const repos = await getRepos();

  return (
    <section id="git" className="px-6 py-24 sm:px-10 lg:px-16">
      <header className="mb-10">
        <p className="font-mono text-sm text-scorch">$ git log</p>
        <h2 className="mt-3 font-display text-4xl text-bone sm:text-5xl">
          in the <span className="italic text-ember">open</span>
        </h2>
        <p className="mt-3 max-w-xl font-mono text-sm text-bone/50">
          // live from github, refreshed hourly. a curated few, not a dump.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {repos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group block border border-blood/70 bg-smoke px-5 py-4 transition-colors hover:border-ember"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-sm text-bone group-hover:text-ember">
                {repo.name}
              </span>
              <span className="font-mono text-xs text-bone/40">★ {repo.stars}</span>
            </div>
            <p className="mt-2 font-mono text-xs leading-relaxed text-bone/55">
              {repo.description}
            </p>
            <div className="mt-3 flex items-center gap-4 font-mono text-xs text-bone/40">
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: LANG_COLOR[repo.language] ?? LANG_COLOR.default }}
                />
                {repo.language}
              </span>
              <span>updated {repo.updated}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
