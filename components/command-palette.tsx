"use client";

// the nav IS the demo. cmd+k opens a terminal command palette. typing filters,
// enter runs, esc closes. on mobile (or no keyboard) the visible button opens it
// too, so it degrades gracefully. motion is minimal and the reduced-motion floor
// in globals.css neutralizes it for anyone who asks.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Command = {
  id: string;
  label: string;
  hint: string;
  run: () => void;
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<Command[]>(
    () => [
      { id: "work", label: "cd /work", hint: "the builds", run: () => scrollToId("work") },
      { id: "shelf", label: "cd /shelf", hint: "free tools + templates", run: () => scrollToId("shelf") },
      { id: "git", label: "git log", hint: "live repos", run: () => scrollToId("git") },
      { id: "notes", label: "cat /field-notes", hint: "the writing", run: () => (window.location.href = "/notes") },
      { id: "ask", label: "./ask-the-path", hint: "talk to the agent", run: () => scrollToId("ask") },
      { id: "colophon", label: "cat /colophon", hint: "how this was built", run: () => (window.location.href = "/colophon") },
      { id: "github", label: "open github", hint: "github.com/your-username", run: () => window.open("https://github.com/your-username", "_blank") },
      { id: "instagram", label: "open instagram", hint: "@yourhandle", run: () => window.open("#", "_blank") },
      { id: "email", label: "mail me", hint: "you@example.com", run: () => (window.location.href = "mailto:you@example.com") },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [query, commands]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        close();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function onListKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[active];
      if (cmd) {
        cmd.run();
        close();
      }
    }
  }

  return (
    <>
      {/* visible trigger: keyboard users get cmd+k, everyone else gets this */}
      <button
        onClick={() => setOpen(true)}
        aria-label="open command palette"
        className="fixed right-4 top-4 z-40 border border-blood/60 bg-smoke/80 px-3 py-1.5 font-mono text-xs text-bone/80 backdrop-blur hover:border-ember hover:text-ember"
      >
        <span className="text-ember">$</span> cmd
        <span className="ml-1 text-bone/40">k</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian/80 px-4 pt-[18vh] backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="command palette"
        >
          <div
            className="w-full max-w-lg border border-blood bg-smoke shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-blood/60 px-4 py-3">
              <span className="font-mono text-ember">$</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onListKey}
                placeholder="type a command, or where you want to go"
                className="w-full bg-transparent font-mono text-sm text-bone placeholder:text-bone/30 focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
            </div>
            <ul className="max-h-72 overflow-y-auto py-1">
              {filtered.length === 0 && (
                <li className="px-4 py-3 font-mono text-sm text-bone/40">
                  no such command. // try another.
                </li>
              )}
              {filtered.map((cmd, i) => (
                <li key={cmd.id}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => {
                      cmd.run();
                      close();
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-mono text-sm ${
                      i === active ? "bg-blood/30 text-bone" : "text-bone/70"
                    }`}
                  >
                    <span>
                      <span className="text-scorch">{i === active ? "→" : " "}</span>{" "}
                      {cmd.label}
                    </span>
                    <span className="text-bone/30">{cmd.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
