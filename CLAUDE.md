# CLAUDE.md // agent portfolio template

read this first. it is the floor. everything inherits from it. this is a starter
template; edit the tokens, refusals, and voice to make it your own.

## design tokens (law)

never use tailwind default colors or radii. define your palette here and in
`app/globals.css`. the default theme:

```
obsidian  #0A0A0A   base / background
smoke     #1A1A1A   surface / cards
ember     #DC2626   primary / accent
blood     #7F1D1D   depth / borders
scorch    #EA580C   spark / secondary accent
bone      #F5F0EB   text on dark
```

fonts: a display serif + a monospace. swap in `app/layout.tsx`.

## refusals (the no-list, edit to taste)

- no tailwind default colors or radii. tokens only.
- no gradient hover states.
- no generic dark-mode-grid-of-cards energy.
- keep copy in one consistent voice.

## engineering rules

- next.js app router + typescript + tailwind v4 (custom tokens via @theme).
- secrets: never in client code. route handlers only; secrets in env.
- prefers-reduced-motion is global and built before any animation; every effect
  has a static fallback.
- the embedded agent is grounded: it only knows the knowledge base in
  `lib/ask-system-prompt.ts` and refuses to invent facts.

## what to fill in

1. tokens + fonts (globals.css, layout.tsx)
2. copy (hero.tsx, page.tsx)
3. the agent's knowledge (lib/ask-system-prompt.ts, the [FILL] markers)
4. your work + repos + products (lib/case-studies.ts, lib/repos.ts, lib/products.ts)
5. field notes (content/notes/*.mdx)
