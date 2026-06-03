// the shelf. free-first, email-gated products. swap these for your own.

export type Product = {
  slug: string;
  title: string;
  emberWord: string;
  pitch: string;
  download: string; // a real url, or "#" until you host it
};

export const PRODUCTS: Product[] = [
  {
    slug: "starter-one",
    title: "your first product",
    emberWord: "first",
    pitch: "a one-line, in-voice pitch for the thing people get when they drop their email. a template, a tool, a pack.",
    download: "#",
  },
  {
    slug: "starter-two",
    title: "your second product",
    emberWord: "second",
    pitch: "free for an email. say what it is and why it's worth their inbox. keep it short and a little dry.",
    download: "#",
  },
  {
    slug: "starter-three",
    title: "your third product",
    emberWord: "third",
    pitch: "no course, no funnel, just the goods. one shared card, three instances. don't overbuild.",
    download: "#",
  },
];
