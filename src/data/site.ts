export type NavigationItem = {
  label: string;
  href: string;
  key: "intro" | "projects" | "blog";
};

export type CardItem = {
  title: string;
  meta: string;
  description: string;
  href?: string;
};

export const navigation: NavigationItem[] = [
  { label: "intro", href: "/", key: "intro" },
  { label: "projects", href: "/projects.html", key: "projects" },
  { label: "blog", href: "/blog.html", key: "blog" },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alanqi" },
  { label: "Instagram", href: "https://instagram.com/alanqi03" },
  { label: "X", href: "https://x.com/alanthology" },
] as const;

export const interests = [
  "Gym, running, tennis, pickleball",
  "70mm IMAX, Beef S2, TFT",
  "Flying across the Pacific, coconut mango boom, Khao Tiew Pad Thai",
] as const;

export const principles = [
  "Always be curious",
  "Enjoy life because you only live once",
  "Try your best",
] as const;

export const guandan = {
  title: "Guandan",
  year: 2026,
  image: "/assets/guandan.jpg",
  description: "Play Guandan (掼蛋), a Chinese card game for four, in your browser. Team up with a bot to take on two rivals.",
  url: "https://guandan.alanqi03.workers.dev/",
  overview: "/projects/guandan.html",
};

export const projects = [guandan];

export const posts: CardItem[] = [
  {
    title: "First post title",
    meta: "July 2026",
    description: "A short teaser line describing the post.",
  },
  {
    title: "Second post title",
    meta: "June 2026",
    description: "A short teaser line describing the post.",
  },
];
