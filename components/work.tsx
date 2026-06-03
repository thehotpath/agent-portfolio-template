// the work. one real case study fully filled, the rest stubbed. every study
// foregrounds the agent-driven workflow, because that is the job. window dots on
// each card tie it to the carousel system. sticky-split layout comes in tier 2c.

import { CASE_STUDIES, type CaseStudy } from "@/lib/case-studies";

function WindowDots() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-scorch/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-bone/30" />
    </div>
  );
}

function Shipped({ study }: { study: CaseStudy }) {
  return (
    <article className="border border-blood bg-smoke">
      <div className="flex items-center justify-between border-b border-blood/60 px-5 py-3">
        <WindowDots />
        <span className="font-mono text-xs text-bone/40">// {study.index} / shipped</span>
      </div>
      <div className="space-y-5 px-5 py-6 sm:px-8 sm:py-8">
        <header className="space-y-2">
          <h3 className="font-display text-3xl text-bone sm:text-4xl">
            {study.title.split(study.emberWord).map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && <span className="italic text-ember">{study.emberWord}</span>}
              </span>
            ))}
          </h3>
          <p className="font-mono text-sm text-bone/60">{study.oneLine}</p>
        </header>

        <dl className="space-y-4 text-sm leading-relaxed text-bone/80">
          {study.problem && (
            <div>
              <dt className="mb-1 font-mono text-xs text-scorch">the problem</dt>
              <dd>{study.problem}</dd>
            </div>
          )}
          {study.approach && (
            <div>
              <dt className="mb-1 font-mono text-xs text-scorch">the agent approach</dt>
              <dd>{study.approach}</dd>
            </div>
          )}
          {study.result && (
            <div>
              <dt className="mb-1 font-mono text-xs text-scorch">the result</dt>
              <dd>{study.result}</dd>
            </div>
          )}
          {study.moment && (
            <div>
              <dt className="mb-1 font-mono text-xs text-scorch">the wait-this-works moment</dt>
              <dd className="text-bone">{study.moment}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-blood/40 pt-4">
          <span className="font-mono text-xs text-bone/40">{study.stack.join("  ·  ")}</span>
          <span className="grow" />
          {study.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="font-mono text-xs text-ember hover:text-scorch"
            >
              {l.label} <span className="text-scorch">→</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function Stub({ study }: { study: CaseStudy }) {
  return (
    <article className="border border-blood/50 bg-smoke/50">
      <div className="flex items-center justify-between border-b border-blood/40 px-5 py-3">
        <WindowDots />
        <span className="font-mono text-xs text-bone/30">// {study.index} / in the log</span>
      </div>
      <div className="space-y-2 px-5 py-6 sm:px-8">
        <h3 className="font-display text-2xl text-bone/80">
          {study.title.split(study.emberWord).map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && <span className="italic text-ember/80">{study.emberWord}</span>}
            </span>
          ))}
        </h3>
        <p className="font-mono text-sm text-bone/50">{study.oneLine}</p>
        <div className="flex flex-wrap gap-x-4 pt-2">
          {study.links.map((l) => (
            <a key={l.href} href={l.href} className="font-mono text-xs text-ember/80 hover:text-ember">
              {l.label} <span className="text-scorch">→</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="px-6 py-24 sm:px-10 lg:px-16">
      <header className="mb-10">
        <p className="font-mono text-sm text-scorch">$ cd /work</p>
        <h2 className="mt-3 font-display text-4xl text-bone sm:text-5xl">
          things that <span className="italic text-ember">ship</span>
        </h2>
        <p className="mt-3 max-w-xl font-mono text-sm text-bone/50">
          // not "i can code." plenty of people can. this is what it looks like
          to take an idea all the way to shipped.
        </p>
      </header>

      <div className="mx-auto grid max-w-3xl gap-6">
        {CASE_STUDIES.map((s) =>
          s.status === "shipped" ? <Shipped key={s.slug} study={s} /> : <Stub key={s.slug} study={s} />
        )}
      </div>
    </section>
  );
}
