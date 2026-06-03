// the hero. one accent word in the headline. swap the copy for your own.
// the radial bleed is a static css gradient; nothing to animate.

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-start justify-center overflow-hidden px-6 sm:px-10 lg:px-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 85% 15%, rgba(220,38,38,0.28) 0%, rgba(127,29,29,0.12) 35%, rgba(10,10,10,0) 70%)",
        }}
      />
      <p className="mb-6 font-mono text-xs tracking-[0.3em] text-bone/40">
        // your tagline here
      </p>
      <h1 className="font-display text-6xl leading-[0.95] text-bone sm:text-7xl lg:text-8xl">
        your <span className="italic text-ember">brand</span> name
      </h1>
      <p className="mt-6 font-display text-2xl text-bone/80 sm:text-3xl">
        your one-line thesis.
      </p>
      <p className="mt-8 font-mono text-sm text-bone/50">
        // what you do, in three quick phrases
      </p>
      <p className="mt-12 font-mono text-xs text-bone/40">
        press <span className="text-ember">cmd</span>
        <span className="text-bone/30">+</span>
        <span className="text-ember">k</span>, the nav is the demo.
      </p>
    </section>
  );
}
