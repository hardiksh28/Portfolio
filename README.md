# hardiksharma.in

Personal portfolio of **Hardik Sharma**, a full-stack developer from Jaipur.

A calm, bento-style profile page with:

- Intro with a live "terminal" status and an *Open to internships* badge
- **Live GitHub contribution graph**, fetched on every visit (with streaks and active days)
- **stash.**, the doodled budgeting PWA ([live](https://stash-sigma-bice.vercel.app/) · [code](https://github.com/hardiksh28/Stash))
- Projects: ApplyJi, FocusForge, Todo CLI
- Journey timeline, "How I build" steps, toolbox and contact
- Light and dark themes (toggle in the navbar, remembers your choice, follows the system on first visit)

Layout inspired by the "Maya Lind Profile" bento template on motionsites.ai.

## Stack

React 19 · Vite · TypeScript · plain CSS · lucide-react · PostHog + Vercel Analytics + GA

## Run locally

```bash
npm install
npm run dev
```

All content lives in `src/data.ts`. Edit it to update projects, timeline or links.

Deployed on Vercel: every push to `main` goes live at https://hardiksharma.in.
