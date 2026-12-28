export type Contact = {
  name: string;
  value: string;
  href: string;
  icon: 'email' | 'github' | 'linkedin';
  /** how the icon moves on hover */
  motion: 'wiggle' | 'spin' | 'hop';
};

export type Project = {
  slug: string;
  title: string;
  /** used where the full title is too long */
  shortTitle?: string;
  /** a few words under the name on the home page posters */
  tagline: string;
  /** one-word tag, e.g. Product, Research */
  type: string;
  date: string;
  year: number;
  /** one or two sentences, always visible on /projects */
  summary: string;
  /** full paragraph, shown when a project is expanded */
  description: string;
  stack: string[];
  /** file name in /static/projects */
  img?: string;
  /** when it isn't simply a screenshot of the project */
  imgAlt?: string;
  /** CSS object-position, when the default crop hides the good part */
  imgPosition?: string;
  live?: string;
  /** one repo, or several named ones, e.g. [{ name: 'web', href: '…' }] */
  github?: string | { name: string; href: string }[];
  read?: string;
  /** link to a dataset paper or page */
  dataset?: string;
  status?: 'wip';
  /** gives the project a poster on the home page, in this order */
  poster?: number;
  /** headline numbers, e.g. { value: '3h → 5min', label: 'per batch' } */
  metrics?: { value: string; label: string }[];
  /** extra write-up blocks on /projects (problem, solution, ...) */
  sections?: { title: string; body: string }[];
};

export type Job = {
  role: string;
  /** shorter role for the big headline, when the full one doesn't fit */
  headline?: string;
  org: string;
  /** the organization in one word, for the date button */
  short: string;
  /** team or college, shown under the logo */
  team?: string;
  href: string;
  /** file name in /static/experience */
  logo: string;
  /** in /static/experience, as <img>-800.webp and <img>-1200.webp */
  img: string;
  imgAlt: string;
  imgPosition?: string;
  /** e.g. "Apr 2023 – Dec 2025"; the length is worked out from this */
  dates: string;
  /** short dates for the button, e.g. "2023 – 2025" */
  tab: string;
  /** the one thing to know, a few words */
  fact: string;
  /** shown when the job is expanded */
  summary: string;
  points: string[];
};

export type StackGroup = { title: string; items: string[] };
