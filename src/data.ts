export const PROFILE = {
  name: "Hardik Sharma",
  first: "Hardik",
  role: "Full-Stack Developer",
  building: "ApplyJi",
  previously: "Photography Head at Maverick Club",
  bio: "B.Tech CS student at JECRC, Jaipur. I ship full-stack products solo, from the database schema and auth to billing and the last pixel.",
  email: "hardik9462@gmail.com",
  github: "https://github.com/hardiksh28",
  githubUser: "hardiksh28",
  linkedin: "https://www.linkedin.com/in/hardik-sharma-a4293528b",
  twitter: "https://x.com/hardikhs2806",
  location: "Jaipur, India",
  avatar: "https://github.com/hardiksh28.png?size=440",
};

export const TERMINAL_LINES = [
  "building ApplyJi",
  "shipping stash.",
  "open to remote internships",
  "writing production-ready MERN",
  "git push origin main",
];

export const TIMELINE = [
  { title: "ApplyJi — founder & solo dev", years: "2026 – now" },
  { title: "stash. — shipped", years: "2026" },
  { title: "FocusForge — full-stack build", years: "2026" },
  { title: "Photography Head, Maverick Club", years: "2023 – 2025" },
  { title: "B.Tech CSE, JECRC", years: "2023 – 2027" },
  { title: "Todo CLI — Node.js tool", years: "First build" },
];

export const STASH = {
  name: "stash.",
  tagline: "How much can I spend today?",
  description:
    "A budgeting app that works like a doodled notebook. It gives you one number: what's safe to spend today, with bills and savings already covered. It runs as an installable app, works offline, and keeps your data on your phone.",
  url: "https://stash-sigma-bice.vercel.app/",
  repo: "https://github.com/hardiksh28/Stash",
  features: ["Safe-to-spend daily", "Reality check", "Offline PWA", "₹ $ € £"],
};

export type Project = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  tech: string[];
  url?: string;
  highlights: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "applyji",
    title: "ApplyJi",
    kicker: "SaaS · built solo",
    url: "https://applyji.online",
    description:
      "A free job-application tracker that kills the spreadsheet: Kanban board, a Chrome extension, and AI Gmail sync that moves cards for you.",
    tech: ["Next.js 14", "Supabase", "PostgreSQL", "Claude AI", "Chrome MV3", "Lemon Squeezy"],
    highlights: [
      "Multi-tenant Postgres with Row Level Security, audit trails and pg_cron cleanup",
      "Chrome extension flags already-applied jobs on LinkedIn, Indeed, Greenhouse & Lever",
      "Claude parses Gmail server-side to detect interviews, offers and rejections",
      "Idempotent billing webhooks, trials and automatic sales tax",
    ],
  },
  {
    id: "focusforge",
    title: "FocusForge",
    kicker: "MERN · gamified focus",
    url: "https://focus-forge-rose.vercel.app/",
    description:
      "Turns tasks into quests and enforces focus with an anti-cheat Pomodoro timer and live leaderboards.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind"],
    highlights: [
      "JWT auth with strict server-side validation of tracked time",
      "MongoDB schema tuned for real-time leaderboard aggregations",
    ],
  },
  {
    id: "todocli",
    title: "Todo CLI",
    kicker: "Node.js · terminal",
    description:
      "A command-driven task manager for the terminal with a storage layer that can swap JSON for a database.",
    tech: ["Node.js", "Commander.js", "Async File I/O"],
    highlights: ["Modular commands with scalable argument parsing", "Storage abstraction for future databases"],
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Find the pain",
    body: "I start from a real frustration, mine or a user's, and write down the one thing the product must do well.",
  },
  {
    n: "02",
    title: "Model the data",
    body: "Schema, auth and security rules come first: Row Level Security, JWT, and validation on the server, never only in the UI.",
  },
  {
    n: "03",
    title: "Ship the slice",
    body: "One working path from end to end, deployed early, then polished pixel by pixel without a component library.",
  },
  {
    n: "04",
    title: "Measure & iterate",
    body: "Analytics, feedback and quick fixes. Real users decide what gets built next, not my to-do list.",
  },
];

export const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT Auth", "Webhooks"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "MongoDB", "Mongoose"] },
  { group: "Tooling", items: ["Git", "Vercel", "Postman", "PostHog", "Chrome Extensions", "Claude API"] },
];
