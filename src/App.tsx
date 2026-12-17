import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import posthog from "posthog-js";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  Wrench,
  Layers,
  GitPullRequest,
  Send,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILLS, STASH, STEPS, TERMINAL_LINES, TIMELINE } from "./data";

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function track(event: string, props?: Record<string, unknown>) {
  try {
    posthog.capture(event, props);
  } catch {
    /* analytics is optional */
  }
}

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.9L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z" />
    </svg>
  );
}

function Chip({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="chip">
      {icon}
      {children}
    </span>
  );
}

function Card({
  className = "",
  i,
  children,
  style,
}: {
  className?: string;
  i: number;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <section className={`card rise ${className}`} style={{ ...style, ["--i" as string]: i }}>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* theme                                                               */
/* ------------------------------------------------------------------ */

type Theme = "light" | "dark";

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme as Theme) || "light",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage can be unavailable */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", theme === "dark" ? "#141312" : "#EEECE8");
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

/* ------------------------------------------------------------------ */
/* nav                                                                 */
/* ------------------------------------------------------------------ */

function Nav({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  return (
    <header className="nav rise" style={{ ["--i" as string]: 0 }}>
      <a href="#top" className="logo" aria-label="Hardik Sharma, home">
        <span className="logo-mark">h</span>
        <span className="logo-word">
          hardik<span className="accent">.</span>
        </span>
      </a>
      <nav className="nav-links" aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#github">GitHub</a>
        <a href="#stash">stash.</a>
        <a href="#contact">Contact</a>
      </nav>
      <button
        type="button"
        className="theme-toggle"
        onClick={() => {
          toggle();
          track("theme_toggled", { to: theme === "dark" ? "light" : "dark" });
        }}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        title={theme === "dark" ? "Light theme" : "Dark theme"}
      >
        <span className={`tt-icon ${theme === "dark" ? "is-hidden" : ""}`}>
          <Moon size={16} />
        </span>
        <span className={`tt-icon ${theme === "dark" ? "" : "is-hidden"}`}>
          <Sun size={16} />
        </span>
      </button>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* intro                                                               */
/* ------------------------------------------------------------------ */

function TerminalPill() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(reducedMotion() ? TERMINAL_LINES[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    const full = TERMINAL_LINES[line];
    let delay = deleting ? 28 : 62;
    if (!deleting && chars === full.length) delay = 1700;
    if (deleting && chars === 0) delay = 260;
    const t = setTimeout(() => {
      if (!deleting && chars === full.length) setDeleting(true);
      else if (deleting && chars === 0) {
        setDeleting(false);
        setLine((l) => (l + 1) % TERMINAL_LINES.length);
      } else setChars((c) => c + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [chars, deleting, line]);

  return (
    <div className="pill pill-term" aria-label={`Currently: ${TERMINAL_LINES.join(", ")}`}>
      <span className="term-dot">
        <Terminal size={14} />
      </span>
      <span className="term-prompt">~/hardik $</span>
      <span className="term-text" aria-hidden="true">
        {TERMINAL_LINES[line].slice(0, chars)}
        <span className="caret" />
      </span>
    </div>
  );
}

function Intro() {
  const [avatarOk, setAvatarOk] = useState(true);
  return (
    <div className="intro" id="top">
      {avatarOk ? (
        <img
          className="avatar rise"
          style={{ ["--i" as string]: 1 }}
          src={PROFILE.avatar}
          alt="Hardik Sharma"
          width={145}
          height={145}
          onError={() => setAvatarOk(false)}
        />
      ) : (
        <div className="avatar avatar-fallback rise" style={{ ["--i" as string]: 1 }} aria-label="Hardik Sharma">
          HS
        </div>
      )}
      <div className="intro-copy">
        <h1 className="headline rise" style={{ ["--i" as string]: 2 }}>
          Hi, I’m {PROFILE.name}. I build full-stack products, and right now I’m working on{" "}
          <span className="hl-link">myself</span>, one shipped idea at a time.<span className="muted"> I also used to run the photo team at Maverick Club.</span>
        </h1>
        <p className="bio rise" style={{ ["--i" as string]: 3 }}>
          I’m a CS student at JECRC in Jaipur. I love taking an idea from an empty folder to something people
          actually use, so I usually end up handling the database, the auth, the payments and the pixels on my own.
        </p>
        <div className="intro-row rise" style={{ ["--i" as string]: 4 }}>
          <TerminalPill />
          <div className="pill pill-avail">
            <span className="live-dot" />
            Open to internships
          </div>
          <div className="socials">
            <a className="icon-btn" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a className="icon-btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
            <a className="icon-btn" href={PROFILE.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)">
              <XIcon size={15} />
            </a>
            <a className="icon-btn" href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Mail size={17} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* row 1: timeline · github · stash                                    */
/* ------------------------------------------------------------------ */

function TimelineCard() {
  const items = [...TIMELINE, ...TIMELINE];
  return (
    <Card i={5} className="c-timeline">
      <Chip icon={<Briefcase size={13} />}>Journey</Chip>
      <div className="tl-mask">
        <ul className="tl-list">
          {items.map((t, idx) => (
            <li key={idx} aria-hidden={idx >= TIMELINE.length}>
              <span className="tl-dot" />
              <span className="tl-title">{t.title}</span>
              <span className="tl-years">{t.years}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

type Day = { date: string; count: number; level: number };

function useContributions(user: string) {
  const [state, setState] = useState<{ days: Day[]; total: number } | null | "error">(null);
  useEffect(() => {
    let alive = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j) => {
        if (!alive) return;
        const days: Day[] = j.contributions ?? [];
        setState({ days, total: j.total?.lastYear ?? days.reduce((s, d) => s + d.count, 0) });
      })
      .catch(() => alive && setState("error"));
    return () => {
      alive = false;
    };
  }, [user]);
  return state;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function GithubCard() {
  const data = useContributions(PROFILE.githubUser);

  const view = useMemo(() => {
    if (!data || data === "error") return null;
    const days = data.days;
    if (!days.length) return null;
    // pad the first week so columns start on Sunday, like GitHub
    const firstDow = new Date(days[0].date + "T00:00:00").getDay();
    const cells: (Day | null)[] = [...Array(firstDow).fill(null), ...days];
    const weeks: (Day | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
    const labels: { x: number; m: string }[] = [];
    let last = -1;
    weeks.forEach((w, x) => {
      const d = w.find(Boolean);
      if (!d) return;
      const m = new Date(d.date + "T00:00:00").getMonth();
      if (m !== last) {
        const prev = labels[labels.length - 1];
        if (x < weeks.length - 2 && (!prev || x - prev.x >= 3)) labels.push({ x, m: MONTHS[m] });
        last = m;
      }
    });
    // streaks
    let cur = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) cur++;
      else if (i === days.length - 1) continue; // today may be empty so far
      else break;
    }
    let best = 0;
    let run = 0;
    for (const d of days) {
      run = d.count > 0 ? run + 1 : 0;
      best = Math.max(best, run);
    }
    const active = days.filter((d) => d.count > 0).length;
    return { weeks, labels, cur, best, active, total: data.total };
  }, [data]);

  const graphRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = graphRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [view]);

  const S = 12; // cell pitch
  const W = (view?.weeks.length ?? 53) * S;

  return (
    <Card i={6} className="c-github" style={{}}>
      <div className="card-head" id="github">
        <Chip icon={<Github size={13} />}>GitHub</Chip>
        <a className="mini-link" href={PROFILE.github} target="_blank" rel="noreferrer">
          @{PROFILE.githubUser} <ArrowUpRight size={13} />
        </a>
      </div>
      <div className="gh-stats">
        <div>
          <div className="gh-num">{view ? view.total.toLocaleString("en-IN") : "..."}</div>
          <div className="gh-lbl">contributions in the last year</div>
        </div>
        <div className="gh-mini">
          <div>
            <b>{view ? view.cur : "..."}</b>
            <span>day streak</span>
          </div>
          <div>
            <b>{view ? view.best : "..."}</b>
            <span>best streak</span>
          </div>
          <div>
            <b>{view ? view.active : "..."}</b>
            <span>active days</span>
          </div>
        </div>
      </div>
      <div className="gh-graph" ref={graphRef}>
        {data === "error" ? (
          <img
            className="gh-fallback"
            src={`https://ghchart.rshah.org/40c463/${PROFILE.githubUser}`}
            alt="GitHub contribution graph"
          />
        ) : (
          <svg viewBox={`0 0 ${W} ${7 * S + 16}`} role="img" aria-label="GitHub contribution graph for the last year">
            {view?.labels.map((l) => (
              <text key={l.x} x={l.x * S} y={9} className="gh-month">
                {l.m}
              </text>
            ))}
            <g transform="translate(0,15)">
              {(view?.weeks ?? Array.from({ length: 53 }, () => Array(7).fill(null))).map((w, x) =>
                w.map((d: Day | null, y: number) =>
                  d === null && view ? null : (
                    <rect
                      key={`${x}-${y}`}
                      x={x * S}
                      y={y * S}
                      width={S - 2.5}
                      height={S - 2.5}
                      rx={2.2}
                      className={`gh-cell l${d ? d.level : 0} ${view ? "" : "is-loading"}`}
                      style={{ ["--d" as string]: `${x * 14}ms` }}
                    >
                      {d && (
                        <title>
                          {d.count} contribution{d.count === 1 ? "" : "s"} on{" "}
                          {new Date(d.date + "T00:00:00").toDateString().slice(4)}
                        </title>
                      )}
                    </rect>
                  ),
                ),
              )}
            </g>
          </svg>
        )}
      </div>
      <div className="gh-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <i key={l} className={`gh-cell l${l}`} />
        ))}
        <span>More</span>
      </div>
    </Card>
  );
}

function Piggy() {
  return (
    <svg className="piggy" viewBox="0 0 120 100" aria-hidden="true">
      <g fill="#FFB3C7" stroke="#1E1C1A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 58c0-20 18-34 40-34 16 0 29 7 35 18l11-3-3 13c3 4 4 8 4 12 0 15-14 25-30 27l-2 8H66l-1-7c-6 0-12-1-17-3l-2 9H35l-1-12C26 79 22 69 22 58Z" />
        <path d="M44 28l-4-13 14 9" />
      </g>
      <circle cx="82" cy="52" r="3.5" fill="#1E1C1A" />
      <path d="M52 34h18" stroke="#1E1C1A" strokeWidth="4" strokeLinecap="round" />
      <path d="M18 56c-6 0-9-4-7-8" fill="none" stroke="#1E1C1A" strokeWidth="3" strokeLinecap="round" />
      <g className="coin">
        <circle cx="61" cy="12" r="9" fill="#FFE14D" stroke="#1E1C1A" strokeWidth="3" />
        <path d="M58 12h6" stroke="#1E1C1A" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function StashCard() {
  const target = 640;
  const [n, setN] = useState(reducedMotion() ? target : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    const start = performance.now() + 900;
    const step = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / 1300));
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Card i={7} className="c-stash">
      <div className="card-head" id="stash">
        <span className="chip chip-stash">
          <Sparkles size={13} />
          Just shipped
        </span>
        <span className="stash-sticker">works offline!</span>
      </div>
      <div className="stash-logo">stash.</div>
      <div className="stash-note">
        <span className="stash-q">safe to spend today</span>
        <span className="stash-amt">₹{n}</span>
        <span className="stash-sub">bills &amp; savings already covered ✓</span>
      </div>
      <Piggy />
      <div className="stash-actions">
        <a
          className="btn-doodle"
          href={STASH.url}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("project_clicked", { project: "stash" })}
        >
          Try stash <ArrowUpRight size={14} />
        </a>
        <a className="btn-doodle ghost" href={STASH.repo} target="_blank" rel="noreferrer" aria-label="stash source code on GitHub">
          <Github size={14} /> Code
        </a>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* row 2: map · photography · how I build                              */
/* ------------------------------------------------------------------ */

function useClock(tz: string) {
  const fmt = useMemo(
    () => new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: tz }),
    [tz],
  );
  const [now, setNow] = useState(() => fmt.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setNow(fmt.format(new Date())), 10_000);
    return () => clearInterval(id);
  }, [fmt]);
  return now;
}

function MapCard() {
  const time = useClock("Asia/Kolkata");
  return (
    <Card i={8} className="c-map">
      <div className="map-frame">
        <svg className="map-svg" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="260" className="map-bg" />
          <path className="map-park" d="M24 30c30-14 70-8 84 12s-6 46-40 44-60-10-62-28 2-22 18-28Z" />
          <path className="map-water" d="M286 168c22-14 64-12 84 6s10 52-24 60-70-2-78-24 0-30 18-42Z" />
          <path className="map-park" d="M300 22h70v44h-70z" />
          <g className="map-road-sm">
            <path d="M0 60h400M0 120h400M0 205h400M60 0v260M140 0v260M230 0v260M330 0v260" />
            <path d="M0 160l180-110M90 260l180-260M200 260l200-130" />
          </g>
          <g className="map-road">
            <path d="M0 96c80 8 140 34 210 30s120-40 190-30" />
            <path d="M184 0c-6 70 6 140 34 260" />
            <path d="M0 230c90-28 170-36 400-10" />
          </g>
          <circle cx="200" cy="128" r="70" className="map-ring" />
        </svg>
        <div className="map-city">Jaipur</div>
        <div className="map-pin">
          <span className="pin-halo" />
          <span className="pin-dot" />
        </div>
        <div className="map-tag">
          <MapPin size={12} /> Jaipur, India · {time} IST
        </div>
      </div>
    </Card>
  );
}

function PhotoCard() {
  return (
    <Card i={9} className="c-photo">
      <div className="vf">
        <span className="vf-c tl" />
        <span className="vf-c tr" />
        <span className="vf-c bl" />
        <span className="vf-c br" />
        <div className="vf-top">
          <span className="rec">
            <i /> REC
          </span>
          <span>ISO 400</span>
        </div>
        <svg className="aperture" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" />
          {Array.from({ length: 6 }).map((_, k) => (
            <path key={k} d="M50 4 L74 46 L50 50 Z" transform={`rotate(${k * 60} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="12" className="ap-core" />
        </svg>
        <div className="vf-copy">
          <b>Photography Head</b>
          <span>Maverick Club · 20 people · 25+ events</span>
        </div>
        <div className="vf-bottom">
          <span>f/1.8</span>
          <span>1/250</span>
          <span>35mm</span>
        </div>
      </div>
    </Card>
  );
}

function StepsCard() {
  const [idx, setIdx] = useState(0);
  const holdUntil = useRef(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const id = setInterval(() => {
      if (Date.now() < holdUntil.current) return;
      setIdx((i) => (i + 1) % STEPS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);
  const s = STEPS[idx];
  return (
    <Card i={10} className="c-steps">
      <Chip icon={<Wrench size={13} />}>How I build</Chip>
      <div className="steps-body">
        <h3 key={`t${idx}`} className="steps-title swap">
          {s.n} {s.title}
        </h3>
        <p key={`b${idx}`} className="steps-text swap">
          {s.body}
        </p>
      </div>
      <div className="seg" role="tablist" aria-label="Steps">
        <span className="seg-pill" style={{ transform: `translateX(${idx * 100}%)` }} />
        {STEPS.map((st, k) => (
          <button
            key={st.n}
            role="tab"
            aria-selected={k === idx}
            className={k === idx ? "on" : ""}
            onClick={() => {
              setIdx(k);
              holdUntil.current = Date.now() + 6000;
            }}
          >
            Step {st.n}
          </button>
        ))}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* row 3: projects                                                     */
/* ------------------------------------------------------------------ */

function ProjectLinks({
  url,
  repo,
  extra,
  id,
}: {
  url?: string;
  repo?: string;
  extra?: { label: string; url: string };
  id: string;
}) {
  if (!url) return <span className="proj-soon">CLI · runs locally</span>;
  return (
    <div className="proj-btns">
      <a
        className="btn-solid"
        href={url}
        target="_blank"
        rel="noreferrer"
        onClick={() => track("project_clicked", { project: id })}
      >
        Try it live <ArrowUpRight size={14} />
      </a>
      {repo && (
        <a className="btn-ghost" href={repo} target="_blank" rel="noreferrer">
          <Github size={14} /> Code
        </a>
      )}
      {extra && (
        <a className="btn-ghost" href={extra.url} target="_blank" rel="noreferrer">
          {extra.label} <ArrowUpRight size={14} />
        </a>
      )}
    </div>
  );
}

const REEL_WORDS = ["why", "is", "the", "sky", "blue?"];

function StickReelPreview() {
  const [w, setW] = useState(reducedMotion() ? REEL_WORDS.length - 1 : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    const id = setInterval(() => setW((i) => (i + 1) % (REEL_WORDS.length + 2)), 520);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="reel-stage" aria-hidden="true">
      {["chalk", "paper", "neon"].map((look, k) => (
        <div key={look} className={`reel-phone reel-${look}`} style={{ ["--k" as string]: k }}>
          <svg className="stick" viewBox="0 0 60 90">
            <circle cx="30" cy="14" r="9" />
            <path d="M30 23v30M30 53l-11 22M30 53l11 22" />
            <path className="arm-l" d="M30 32l-13 10" />
            <path className="arm-r" d="M30 32l14-12" />
          </svg>
          {k === 2 && <span className="reel-sticker">₹</span>}
          {k === 1 && (
            <div className="reel-cap">
              {REEL_WORDS.map((word, i) => (
                <span key={i} className={i === w ? "on" : i < w ? "said" : ""}>
                  {word}
                </span>
              ))}
            </div>
          )}
          <span className="reel-tag">{look === "chalk" ? "Chalkboard" : look === "paper" ? "Paper Doodle" : "Neon Night"}</span>
        </div>
      ))}
    </div>
  );
}

function PullRequest() {
  return (
    <div className="pr" aria-hidden="true">
      <div className="pr-head">
        <GitPullRequest size={15} className="pr-icon" />
        <span className="pr-title">fix: handle empty config in parser</span>
        <span className="pr-state">
          <em className="s1">Draft</em>
          <em className="s2">Open</em>
          <em className="s3">Merged</em>
        </span>
      </div>
      <ul className="pr-checks">
        <li style={{ ["--k" as string]: 0 }}>
          <Check size={12} /> Follows CONTRIBUTING.md
        </li>
        <li style={{ ["--k" as string]: 1 }}>
          <Check size={12} /> Tests pass
        </li>
        <li style={{ ["--k" as string]: 2 }}>
          <Check size={12} /> You read and approved the diff
        </li>
      </ul>
    </div>
  );
}

function Kanban() {
  const cols = ["Applied", "Interview", "Offer"];
  return (
    <div className="kanban" aria-hidden="true">
      {cols.map((c, k) => (
        <div key={c} className="kb-col">
          <span className="kb-h">
            {c} <em>{[4, 2, 1][k]}</em>
          </span>
          <span className="kb-card" />
          {k < 2 && <span className="kb-card short" />}
          {k === 0 && <span className="kb-card" />}
        </div>
      ))}
      <span className="kb-mover">
        <i /> SDE Intern · Remote
      </span>
    </div>
  );
}

function Pomodoro() {
  const total = 25 * 60;
  const [left, setLeft] = useState(total - 83);
  useEffect(() => {
    if (reducedMotion()) return;
    const id = setInterval(() => setLeft((l) => (l <= 0 ? total : l - 1)), 1000);
    return () => clearInterval(id);
  }, [total]);
  const p = 1 - left / total;
  const R = 34;
  const C = 2 * Math.PI * R;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className="pomo" aria-hidden="true">
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={R} className="pomo-track" />
        <circle
          cx="40"
          cy="40"
          r={R}
          className="pomo-fill"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - p)}
          transform="rotate(-90 40 40)"
        />
      </svg>
      <div className="pomo-t">
        {mm}:{ss}
        <small>Quest: focus</small>
      </div>
    </div>
  );
}

function MiniTerm() {
  return (
    <div className="mterm" aria-hidden="true">
      <div className="mterm-bar">
        <i />
        <i />
        <i />
      </div>
      <code>
        <span className="p">$</span> todo add "ship portfolio"
        <br />
        <span className="ok">✓ added #12</span>
        <br />
        <span className="p">$</span> todo list --pending
        <br />
        <span className="dim">[ ] ship portfolio</span>
        <br />
        <span className="dim">[x] fix auth bug</span>
        <span className="caret" />
      </code>
    </div>
  );
}

function ProjectCard({
  i,
  p,
  visual,
  featured = false,
}: {
  i: number;
  p: (typeof PROJECTS)[number];
  visual: ReactNode;
  featured?: boolean;
}) {
  return (
    <Card i={i} className={`c-proj c-${p.id} ${featured ? "is-featured" : ""}`}>
      <div className="card-head">
        <Chip icon={<Layers size={13} />}>{p.kicker}</Chip>
        {featured && <span className="new-badge">New</span>}
      </div>
      <div className="proj-visual">{visual}</div>
      <h3 className="proj-title">{p.title}</h3>
      <p className="proj-desc">{p.description}</p>
      {p.highlights && (
        <ul className="proj-hl">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <div className="tags">
        {p.tech.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <div className="proj-foot">
        <ProjectLinks url={p.url} repo={p.repo} extra={p.extra} id={p.id} />
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* row 4: skills · contact                                             */
/* ------------------------------------------------------------------ */

function SkillsCard() {
  return (
    <Card i={15} className="c-skills">
      <Chip icon={<Terminal size={13} />}>Toolbox</Chip>
      <div className="skills">
        {SKILLS.map((g) => (
          <div key={g.group} className="skill-group">
            <span className="skill-h">{g.group}</span>
            <div className="tags">
              {g.items.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="edu">
        <span>B.Tech Computer Science &amp; Engineering · JECRC</span>
        <span className="muted">2023 - 2027 · CGPA 8.0</span>
      </div>
    </Card>
  );
}

function ContactCard() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      track("email_copied");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };
  return (
    <Card i={16} className="c-contact">
      <div className="card-head" id="contact">
        <Chip icon={<Send size={13} />}>Say hi</Chip>
        <span className="pill-sm">
          <span className="live-dot" /> I usually reply within a day
        </span>
      </div>
      <h3 className="contact-title">
        Got an internship, a product idea or a bug that just won’t go away? <span className="muted">Drop me a message.</span>
      </h3>
      <div className="email-row">
        <a className="btn-solid big" href={`mailto:${PROFILE.email}`} onClick={() => track("email_clicked")}>
          <Mail size={16} /> {PROFILE.email}
        </a>
        <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
      <div className="contact-links">
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={15} /> LinkedIn
        </a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer">
          <Github size={15} /> GitHub
        </a>
        <a href={PROFILE.twitter} target="_blank" rel="noreferrer">
          <XIcon size={13} /> X
        </a>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* app                                                                 */
/* ------------------------------------------------------------------ */

export default function App() {
  const [theme, toggle] = useTheme();
  const [stickreel, mergemate, applyji, focusforge, todocli] = PROJECTS;

  return (
    <div className="page">
      <Nav theme={theme} toggle={toggle} />
      <main>
        <Intro />

        <div className="grid row-1">
          <TimelineCard />
          <GithubCard />
          <StashCard />
        </div>

        <div className="grid row-2">
          <MapCard />
          <PhotoCard />
          <StepsCard />
        </div>

        <h2 className="section-label rise" id="work" style={{ ["--i" as string]: 11 }}>
          Things I’ve built
        </h2>
        <ProjectCard i={11} p={stickreel} visual={<StickReelPreview />} featured />
        <div className="grid row-3">
          <ProjectCard i={11} p={mergemate} visual={<PullRequest />} />
          <ProjectCard i={12} p={applyji} visual={<Kanban />} />
        </div>
        <div className="grid row-3b">
          <ProjectCard i={13} p={focusforge} visual={<Pomodoro />} />
          <ProjectCard i={14} p={todocli} visual={<MiniTerm />} />
        </div>

        <div className="grid row-4">
          <SkillsCard />
          <ContactCard />
        </div>
      </main>
      <footer className="foot">
        <span>© {new Date().getFullYear()} Hardik Sharma</span>
        <span className="muted">Made in Jaipur with React and Vite</span>
      </footer>
    </div>
  );
}
