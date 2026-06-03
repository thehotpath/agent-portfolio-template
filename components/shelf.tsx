"use client";

// the shelf: three products, one shared card, email-gated. proves she ships
// things people use. one component, three instances. don't overbuild.

import { useState } from "react";
import { PRODUCTS, type Product } from "@/lib/products";

function WindowDots() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-scorch/80" />
      <span className="h-2.5 w-2.5 rounded-full bg-bone/30" />
    </div>
  );
}

function Card({ product }: { product: Product }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, product: product.slug }),
      });
      const data = await res.json();
      if (data.ok) {
        setLink(data.download);
        setState("done");
      } else {
        setMsg(data.error || "something went sideways.");
        setState("error");
      }
    } catch {
      setMsg("the gate's offline for a second. try again.");
      setState("error");
    }
  }

  return (
    <article className="flex flex-col border border-blood bg-smoke">
      <div className="flex items-center gap-1.5 border-b border-blood/60 px-5 py-3">
        <WindowDots />
        <span className="ml-2 font-mono text-xs text-bone/40">/shelf</span>
      </div>
      <div className="flex grow flex-col gap-4 px-5 py-6">
        <h3 className="font-display text-2xl text-bone">
          {product.title.split(product.emberWord).map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && <span className="italic text-ember">{product.emberWord}</span>}
            </span>
          ))}
        </h3>
        <p className="grow font-mono text-sm leading-relaxed text-bone/60">{product.pitch}</p>

        {state === "done" ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="border border-ember px-3 py-2 text-center font-mono text-xs text-ember hover:bg-blood/30"
          >
            it's yours. open it <span className="text-scorch">→</span>
          </a>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2">
            <div className="flex items-center gap-2 border-b border-blood/60 pb-1">
              <span className="font-mono text-ember">$</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your email for the link"
                className="w-full bg-transparent font-mono text-sm text-bone placeholder:text-bone/30 focus:outline-none"
                autoComplete="email"
                spellCheck={false}
              />
            </div>
            <button
              type="submit"
              disabled={state === "sending"}
              className="border border-blood/60 px-3 py-2 font-mono text-xs text-bone/80 hover:border-ember hover:text-ember disabled:opacity-50"
            >
              {state === "sending" ? "sending..." : "send it to me"}
            </button>
            {state === "error" && <p className="font-mono text-xs text-ember">// {msg}</p>}
          </form>
        )}
      </div>
    </article>
  );
}

export default function Shelf() {
  return (
    <section id="shelf" className="px-6 py-24 sm:px-10 lg:px-16">
      <header className="mb-10">
        <p className="font-mono text-sm text-scorch">$ cd /shelf</p>
        <h2 className="mt-3 font-display text-4xl text-bone sm:text-5xl">
          things you can <span className="italic text-ember">take</span>
        </h2>
        <p className="mt-3 max-w-xl font-mono text-sm text-bone/50">
          // free, for an email. the tools and templates i actually use. no
          course, no funnel, just the goods.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {PRODUCTS.map((p) => (
          <Card key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
