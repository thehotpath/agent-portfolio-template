# agent portfolio template

a developer-portfolio starter with an embedded, grounded AI agent. next.js (app
router) + typescript + tailwind v4 (custom tokens). swap in your own brand,
content, and knowledge base, then ship it.

what's inside:
- a hero, a cmd+k terminal command palette nav, a work section, a shelf with
  email-gated downloads, a live github showcase, and field notes (markdown).
- an embedded "ask" agent on a route handler (`/api/ask`) that streams, stays in
  voice, and refuses to invent facts. the prompt is grounded in a knowledge base
  you fill in.
- a vanilla, dependency-free scroll system, every effect prefers-reduced-motion guarded.

## make it yours

1. **brand + copy**: edit the design tokens in `app/globals.css`, then the copy in
   `components/hero.tsx` and `app/page.tsx`.
2. **the agent**: fill in your facts in `lib/ask-system-prompt.ts` (look for the
   `[FILL]` markers). the agent only knows what you put there.
3. **your work**: edit `lib/case-studies.ts`, `lib/products.ts`, and `lib/repos.ts`
   (set your github username at the top of `repos.ts`).
4. **field notes**: drop `.mdx` files in `content/notes/`.

## run it

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

## env

- `ANTHROPIC_API_KEY` (required for the agent)
- `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` (optional, the shelf email gate)
- `GITHUB_TOKEN` (optional, lifts the github api rate limit for the showcase)

secrets live in route handlers only, never client code. the agent route falls
back gracefully if a key is missing, so the site never looks broken.

MIT licensed. build something good.
