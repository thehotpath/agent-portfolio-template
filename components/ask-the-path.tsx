"use client";

// the closing argument: an agent inside the portfolio, for a company that builds
// agents. it streams from /api/ask, stays in voice, and refuses off-topic. the
// suggested prompts give a cold visitor a way in. no secrets here; the key lives
// in the route handler.

import { useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTED = [
  "what have you shipped?",
  "how do you build?",
  "what is this site?",
];

export default function AskThePath() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    // open an empty assistant turn we stream into
    setMessages((m) => [...m, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.body) {
        appendToLast("the agent's offline for a second. email her: you@example.com");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        appendToLast(chunk, true);
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
      }
    } catch {
      appendToLast("the agent's offline for a second. email her: you@example.com");
    } finally {
      setBusy(false);
    }
  }

  function appendToLast(text: string, stream = false) {
    setMessages((m) => {
      const copy = [...m];
      const last = copy[copy.length - 1];
      if (last && last.role === "assistant") {
        copy[copy.length - 1] = {
          role: "assistant",
          content: stream ? last.content + text : text,
        };
      }
      return copy;
    });
  }

  return (
    <div className="mx-auto w-full max-w-2xl border border-blood bg-smoke">
      {/* window dots, ties it to the carousel system */}
      <div className="flex items-center gap-1.5 border-b border-blood/60 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-scorch/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-bone/30" />
        <span className="ml-2 font-mono text-xs text-bone/40">ask the path</span>
      </div>

      <div ref={scrollRef} className="max-h-96 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div className="space-y-4">
            <p className="font-mono text-sm text-bone/60">
              // an agent that knows this work. it won't lie to you, and it won't
              pretend to like you either.
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="border border-blood/60 px-3 py-1.5 font-mono text-xs text-bone/70 hover:border-ember hover:text-ember"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className="font-mono text-sm leading-relaxed">
                {m.role === "user" ? (
                  <p className="text-bone/50">
                    <span className="text-ember">$</span> {m.content}
                  </p>
                ) : (
                  <p className="whitespace-pre-wrap text-bone">
                    {m.content}
                    {busy && i === messages.length - 1 && (
                      <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 bg-ember align-baseline" />
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-blood/60 px-4 py-3"
      >
        <span className="font-mono text-ember">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ask about the work"
          maxLength={500}
          disabled={busy}
          className="w-full bg-transparent font-mono text-sm text-bone placeholder:text-bone/30 focus:outline-none disabled:opacity-50"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
