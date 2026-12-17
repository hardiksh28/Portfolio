export const PROFILE = {
  name: "Hardik Sharma",
  first: "Hardik",
  email: "hardik9462@gmail.com",
  github: "https://github.com/hardiksh28",
  githubUser: "hardiksh28",
  linkedin: "https://www.linkedin.com/in/hardik-sharma-a4293528b",
  twitter: "https://x.com/hardikhs2806",
  location: "Jaipur, India",
  avatar: "https://github.com/hardiksh28.png?size=440",
};

export const TERMINAL_LINES = [
  "shipping something new",
  "shipping stash.",
  "looking for a remote internship",
  "fixing one more bug before bed",
  "git push origin main",
];

export const TIMELINE = [
  { title: "Built StickReel", years: "2026" },
  { title: "Building MergeMate", years: "2026 - now" },
  { title: "Building ApplyJi", years: "2026 - now" },
  { title: "Shipped stash.", years: "2026" },
  { title: "Built FocusForge", years: "2026" },
  { title: "Photography Head, Maverick Club", years: "2023 - 2025" },
  { title: "B.Tech CSE at JECRC", years: "2023 - 2027" },
];

export const STASH = {
  url: "https://stash-sigma-bice.vercel.app/",
  repo: "https://github.com/hardiksh28/Stash",
};

export type Project = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  tech: string[];
  url?: string;
  repo?: string;
  highlights?: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "stickreel",
    title: "StickReel",
    kicker: "AI video maker",
    url: "https://stick-reel-khaki.vercel.app/",
    repo: "https://github.com/hardiksh28/StickReel",
    description:
      "Type one line and get a stickman explainer video back, with a script, a voice, word-by-word captions and a 1080p MP4 ready for Reels or Shorts. Most AI video tools want a monthly plan, so I made this one free and built it to run right in your browser. No account needed.",
    tech: ["JavaScript", "Canvas", "WebCodecs", "Kokoro TTS", "Whisper", "Gemini API", "Cloudflare Workers", "Dodo Payments"],
    highlights: [
      "Draws, voices and encodes the whole video on your device, so it costs almost nothing to run",
      "18 voices: six run offline on your device, and twelve more speak Hindi, English and 100+ languages",
      "Upload your own ElevenLabs voiceover and Whisper times every scene and caption to it",
      "Quiz and poll scenes, plus playable links where viewers tap answers and get a score",
    ],
  },
  {
    id: "mergemate",
    title: "MergeMate",
    kicker: "Open source helper",
    url: "https://mergemate-teal.vercel.app/",
    repo: "https://github.com/hardiksh28/MergeMate",
    description:
      "Getting your first open source PR merged is weirdly hard, so I built a mate for it. It finds issues that fit your skills, explains the code in plain English and helps you prep a fix that you write and approve. Every merged PR lands on a public profile you can send to recruiters.",
    tech: ["Next.js", "React", "TypeScript", "Groq", "GitHub OAuth", "Supabase"],
    highlights: [
      "Matches you with issues from active repos using your GitHub, your resume and your level",
      "You sign in with GitHub and PRs open from your own fork, as drafts by default",
      "Reads each repo's CONTRIBUTING.md and tidies your PR title and body to match it",
      "Gives you interview prep for every PR: a quick pitch, a STAR story and likely questions",
    ],
  },
  {
    id: "applyji",
    title: "ApplyJi",
    kicker: "Job tracker SaaS",
    url: "https://applyji.online",
    description:
      "My job hunt spreadsheet was a mess, so I replaced it. ApplyJi is a free tracker with a Kanban board, a Chrome extension and Gmail sync that moves your cards when an interview or rejection email shows up.",
    tech: ["Next.js 14", "Supabase", "PostgreSQL", "Claude AI", "Chrome MV3", "Lemon Squeezy"],
    highlights: [
      "Postgres on Supabase with row level security, audit trails and scheduled cleanup",
      "The Chrome extension tells you if you already applied, on LinkedIn, Indeed, Greenhouse and Lever",
      "Claude reads job emails on the server and spots interviews, offers and rejections",
      "Billing runs on Lemon Squeezy, with trials, safe webhooks and sales tax sorted",
    ],
  },
  {
    id: "focusforge",
    title: "FocusForge",
    kicker: "Gamified focus app",
    url: "https://focus-forge-rose.vercel.app/",
    description:
      "Turns your to-do list into quests and keeps you honest with a Pomodoro timer you can't cheat. There's a live leaderboard too, if a bit of competition helps you focus.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind"],
  },
  {
    id: "todocli",
    title: "Todo CLI",
    kicker: "Terminal tool",
    description:
      "My first proper Node.js tool. A small task manager for the terminal, written so the storage can move from a JSON file to a real database later without touching any of the commands.",
    tech: ["Node.js", "Commander.js", "Async File I/O"],
  },
];

export const STEPS = [
  {
    n: "01",
    title: "Find the pain",
    body: "I start with something that bugs me or someone I know, and write down the one job the product has to do really well.",
  },
  {
    n: "02",
    title: "Get the data right",
    body: "Schema, auth and security come first. I check things on the server, not only in the UI, so nothing falls apart later.",
  },
  {
    n: "03",
    title: "Ship a thin slice",
    body: "I get one flow working end to end and put it online early. Then I keep polishing until it feels right to use.",
  },
  {
    n: "04",
    title: "Watch and improve",
    body: "I look at the analytics and talk to the people using it. What they actually do decides what I build next.",
  },
];

export const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT Auth", "Webhooks", "GitHub API"] },
  { group: "Data", items: ["PostgreSQL", "Supabase", "MongoDB", "Mongoose"] },
  { group: "Tooling", items: ["Git", "Vercel", "Postman", "PostHog", "Chrome Extensions", "LLM APIs"] },
];
