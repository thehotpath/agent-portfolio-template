// the git showcase. curate, don't dump: a hand-picked, ordered list, each
// enriched live from the github api (hourly ISR) with a static fallback.
// set your github username and your repo names below.

export type Repo = {
  name: string;
  description: string;
  language: string;
  stars: number;
  updated: string;
  url: string;
};

// >>> set these <<<
export const GITHUB_USER = "your-username";
export const CURATED = ["repo-one", "repo-two", "repo-three"];

// shown if the github api is unreachable. keep names in sync with CURATED.
export const FALLBACK: Record<string, Repo> = {
  "repo-one": {
    name: "repo-one",
    description: "a one-line description of your repo.",
    language: "TypeScript",
    stars: 0,
    updated: "recently",
    url: `https://github.com/your-username/repo-one`,
  },
  "repo-two": {
    name: "repo-two",
    description: "another repo, one line.",
    language: "Python",
    stars: 0,
    updated: "recently",
    url: `https://github.com/your-username/repo-two`,
  },
  "repo-three": {
    name: "repo-three",
    description: "a third repo, one line.",
    language: "Python",
    stars: 0,
    updated: "recently",
    url: `https://github.com/your-username/repo-three`,
  },
};

export const LANG_COLOR: Record<string, string> = {
  Python: "#e7b3a6",
  TypeScript: "#dc2626",
  JavaScript: "#ea580c",
  HTML: "#f5f0eb",
  default: "#a59c90",
};

function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "recently";
  const days = Math.floor((Date.now() - then) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months === 1) return "a month ago";
  if (months < 12) return `${months} months ago`;
  return "over a year ago";
}

export async function getRepos(): Promise<Repo[]> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const results = await Promise.all(
    CURATED.map(async (name) => {
      try {
        const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${name}`, {
          headers,
          next: { revalidate: 3600 },
        });
        if (!res.ok) return FALLBACK[name];
        const d = await res.json();
        return {
          name: d.name ?? name,
          description: d.description ?? FALLBACK[name]?.description ?? "",
          language: d.language ?? FALLBACK[name]?.language ?? "code",
          stars: d.stargazers_count ?? 0,
          updated: relativeTime(d.pushed_at ?? d.updated_at ?? ""),
          url: d.html_url ?? FALLBACK[name]?.url ?? "#",
        } as Repo;
      } catch {
        return FALLBACK[name];
      }
    })
  );
  return results.filter(Boolean) as Repo[];
}
