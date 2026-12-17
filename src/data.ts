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
  extra?: { label: string; url: string };
};

export const PROJECTS: Project[] = [
  {
    id: "stickreel",
    title: "StickReel",
    kicker: "AI video maker",
    url: "https://stick-reel-khaki.vercel.app/",
    repo: "https://github.com/hardiksh28/StickReel",
    extra: { label: "Templates", url: "https://stick-reel-khaki.vercel.app/templates/" },
    description:
      "Type one topic and StickReel writes the script, voices it, animates the stick figures and adds word-by-word captions. You get a 1080p MP4 for Reels, Shorts or TikTok, plus a thumbnail and subtitles. It's free, there's no sign-up, and the whole video is made in your browser, so nothing gets uploaded.",
    tech: ["JavaScript", "Canvas", "WebCodecs", "Kokoro TTS", "Whisper", "Gemini API", "Cloudflare Workers", "Dodo Payments"],
    highlights: [
      "Six formats to start from: Explainer, Story time, A vs B, Myth vs fact, Top 5 and Quiz",
      "Three looks: Chalkboard for lessons, Paper Doodle for stories and Neon Night for tech and money",
      "18 voices: six run offline on your device, and twelve more speak Hindi, English and 100+ languages",
      "Add your own images, or let the AI pick free logos and photos for each scene, with credits handled",
      "Upload an ElevenLabs voiceover and every scene and caption gets timed to your words",
      "Quiz and poll scenes, plus playable links where viewers tap answers and see their score",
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
