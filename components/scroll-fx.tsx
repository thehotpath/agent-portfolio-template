"use client";

// the scroll system, the dependency-free version. three signature moments,
// each one guarded by prefers-reduced-motion (static fallback, no exceptions),
// each animating only cheap properties so lighthouse stays happy.
//
//   - your brand line: a single ember stroke down the left margin that draws
//     itself as you scroll. the reading thread.
//   - the compile bar: a 2px build indicator at the top; flickers a check at 100%.
//   - count-up: any <CountUp/> number boots up from zero when it enters view.

import { useEffect, useRef, useState } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ScrollThread() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(1);
      setDone(true);
      return;
    }
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const p = max > 0 ? Math.min(h.scrollTop / max, 1) : 0;
        setProgress(p);
        setDone(p > 0.99);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const LEN = 1000;

  return (
    <>
      {/* compile bar */}
      <div
        aria-hidden
        className="fixed left-0 top-0 z-30 h-0.5 bg-ember"
        style={{ width: `${progress * 100}%` }}
      />
      <div
        aria-hidden
        className="fixed right-3 top-2 z-30 font-mono text-xs text-ember transition-opacity"
        style={{ opacity: done ? 1 : 0 }}
      >
        ✓
      </div>

      {/* your brand line, hidden on small screens to keep the margin clean */}
      <svg
        aria-hidden
        className="pointer-events-none fixed left-3 top-0 z-10 hidden h-screen w-3 lg:block"
        viewBox="0 0 10 1000"
        preserveAspectRatio="none"
      >
        <path
          d="M5 0 C 9 250, 1 500, 5 750 S 9 1000, 5 1000"
          fill="none"
          stroke="#dc2626"
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray={LEN}
          strokeDashoffset={LEN * (1 - progress)}
        />
      </svg>
    </>
  );
}

export function CountUp({
  to,
  suffix = "",
  className = "",
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 900;
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(to * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
