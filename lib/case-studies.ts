// the work. one real, fully-filled case study and the rest as stubs.
// replace with your own builds. lead with the agent-driven workflow.

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  emberWord: string;
  oneLine: string;
  status: "shipped" | "stub";
  stack: string[];
  links: { label: string; href: string }[];
  problem?: string;
  approach?: string;
  result?: string;
  moment?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "flagship",
    index: "01",
    title: "your flagship build",
    emberWord: "flagship",
    oneLine: "one line on the problem this shipped thing solves.",
    status: "shipped",
    stack: ["your", "stack", "here"],
    links: [{ label: "live", href: "#" }],
    problem: "describe the problem in plain language. what was broken or slow or generic before you built this.",
    approach: "describe how you built it, and how you directed your tools to get there. constraints first, plan before code.",
    result: "what it does now, and the proof. a live link, a repo, a number you can stand behind.",
    moment: "the one detail you're proudest of. the moment it stopped being a demo and became a system.",
  },
  {
    slug: "second-build",
    index: "02",
    title: "a second build",
    emberWord: "second",
    oneLine: "a second thing you shipped, in one line.",
    status: "stub",
    stack: ["language", "framework"],
    links: [{ label: "github", href: "#" }],
  },
  {
    slug: "third-build",
    index: "03",
    title: "a third build",
    emberWord: "third",
    oneLine: "a third thing, stubbed. fill these in over time.",
    status: "stub",
    stack: ["language", "tool"],
    links: [{ label: "github", href: "#" }],
  },
];
