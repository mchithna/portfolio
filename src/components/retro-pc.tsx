"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import type { Profile, Project } from "../../content/schema";

type AppId = "projects" | "github" | "resume" | "terminal" | "cloud" | "about" | "bin";

const desktopIcons: { id: AppId; label: string }[] = [
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "resume", label: "Resume" },
  { id: "terminal", label: "Terminal" },
  { id: "cloud", label: "Cloud" },
  { id: "about", label: "About" },
];

function isHttpUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

function DesktopIcon({ kind }: { kind: AppId }) {
  if (kind === "projects") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M3 9h10l2.2 3H29v15H3z" fill="#d7a63a" />
        <path d="M3 13h26v14H3z" fill="#f0c14d" />
        <path d="M3 13h26v2H3z" fill="#f6d57a" />
      </svg>
    );
  }
  if (kind === "github") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="#f4f7f8" />
        <path
          fill="#1b2428"
          d="M16 5.2c-6 0-10.8 4.8-10.8 10.8 0 4.8 3.1 8.8 7.4 10.2.5.1.7-.2.7-.5v-1.9c-3 .7-3.6-1.3-3.6-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.4-.3-4.9-1.2-4.9-5.3 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.3 10.3 0 0 1 5.4 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.1-2.5 5-4.9 5.3.4.3.8 1 .8 2v3c0 .3.2.6.8.5 4.3-1.4 7.4-5.4 7.4-10.2C26.8 10 22 5.2 16 5.2z"
        />
      </svg>
    );
  }
  if (kind === "resume") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M8 4h11l7 7v17H8z" fill="#f7f4ee" stroke="#8b8478" strokeWidth="1" />
        <path d="M19 4v7h7" fill="#e4ddd0" />
        <path d="M12 16h10M12 20h10M12 24h7" stroke="#6f695f" strokeWidth="1.3" />
      </svg>
    );
  }
  if (kind === "terminal") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="1.5" fill="#1a2226" />
        <rect x="4" y="6" width="24" height="4" fill="#2c383e" />
        <path d="M8 16l4.5 3.2L8 22.4M14.5 22.5H23" fill="none" stroke="#7dffb0" strokeWidth="1.7" />
      </svg>
    );
  }
  if (kind === "cloud") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M10.5 23.5h13.2a5.2 5.2 0 0 0 .3-10.4 7.3 7.3 0 0 0-13.8-1.5 4.8 4.8 0 0 0 .3 11.9z"
          fill="#f4fbfd"
        />
      </svg>
    );
  }
  if (kind === "about") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="12" fill="#d9e7f5" />
        <circle cx="16" cy="16" r="12" fill="none" stroke="#3d6f99" strokeWidth="1.4" />
        <circle cx="16" cy="11" r="1.7" fill="#2b5d86" />
        <path d="M16 15.2v8" stroke="#2b5d86" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M11 11h10l-1.2 15H12.2z" fill="#d5ddd0" stroke="#6a7764" strokeWidth="1.2" />
      <path d="M9.5 11h13M13 11V8.5h6V11" fill="none" stroke="#6a7764" strokeWidth="1.4" />
      <path d="M14.2 14.5v8M16 14.5v8M17.8 14.5v8" stroke="#6a7764" strokeWidth="1.1" />
    </svg>
  );
}

function RetroWindow({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div className="retro-window" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="retro-window-bar">
        <p id={titleId}>{title}</p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={`Close ${title}`}>
          ×
        </button>
      </div>
      <div className="retro-window-body">{children}</div>
    </div>
  );
}

function TerminalApp({
  profile,
  projects,
}: {
  profile: Profile;
  projects: Project[];
}) {
  const [lines, setLines] = useState<string[]>([
    "MC-98 terminal",
    "Type help for commands.",
  ]);
  const [value, setValue] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [lines]);

  function run(command: string) {
    const input = command.trim().toLowerCase();
    if (!input) return;
    if (input === "clear") {
      setLines([]);
      return;
    }
    const output =
      input === "help"
        ? "help, about, projects, github, resume, contact, clear"
        : input === "about"
          ? `${profile.name} · ${profile.headline}`
          : input === "projects"
            ? projects.map((project) => project.title).join(" · ") || "No projects yet."
            : input === "github"
              ? profile.githubUrl
              : input === "resume"
                ? profile.resumePath
                : input === "contact"
                  ? profile.email
                  : `Unknown command: ${command.trim()}`;
    setLines((current) => [...current, `> ${command.trim()}`, output]);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(value);
    setValue("");
  }

  return (
    <div className="retro-terminal">
      <div className="retro-terminal-log" ref={logRef}>
        {lines.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
      <form onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="retro-terminal-input">
          Terminal command
        </label>
        <span aria-hidden="true">&gt;</span>
        <input
          id="retro-terminal-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit">Run</button>
      </form>
    </div>
  );
}

export function RetroPc({
  profile,
  projects,
}: {
  profile: Profile;
  projects: Project[];
}) {
  const [openApp, setOpenApp] = useState<AppId | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [clock, setClock] = useState("--:--");
  const startRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    const tick = () => setClock(format());
    const timeout = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 30_000);
    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(id);
    };
  }, [profile.timezone]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenApp(null);
        setStartOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!startRef.current?.contains(event.target as Node)) {
        setStartOpen(false);
      }
    }
    if (!startOpen) return;
    window.addEventListener("mousedown", onPointer);
    return () => window.removeEventListener("mousedown", onPointer);
  }, [startOpen]);

  function open(app: AppId) {
    setStartOpen(false);
    setOpenApp(app);
  }

  const githubReady = isHttpUrl(profile.githubUrl);

  return (
    <figure className="retro-pc">
      <svg className="retro-clip-defs" aria-hidden="true">
        <defs>
          <clipPath id="retro-taskbar-curve" clipPathUnits="objectBoundingBox">
            <path d="M0,0.08 Q0.5,0.22 1,0.08 L1,1 L0,1 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="retro-stage">
        <Image
          className="retro-photo retro-photo-light"
          src="/retro/crt-blank-light.jpg"
          alt=""
          width={790}
          height={828}
          preload
          unoptimized
          sizes="(max-width: 839px) 92vw, 38rem"
        />
        <Image
          className="retro-photo retro-photo-dark"
          src="/retro/crt-blank-dark.jpg"
          alt=""
          width={790}
          height={828}
          preload
          unoptimized
          sizes="(max-width: 839px) 92vw, 38rem"
        />

        <div className="retro-glass">
          <div className="retro-desktop">
            <ul className="retro-icons">
              {desktopIcons.map((icon) => (
                <li key={icon.id}>
                  <button
                    type="button"
                    className="retro-icon"
                    aria-pressed={openApp === icon.id}
                    onClick={() => open(icon.id)}
                  >
                    <DesktopIcon kind={icon.id} />
                    <span>{icon.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="retro-bin"
              aria-pressed={openApp === "bin"}
              onClick={() => open("bin")}
            >
              <DesktopIcon kind="bin" />
              <span>Bin</span>
            </button>

            {openApp === "projects" ? (
              <RetroWindow title="Projects" onClose={() => setOpenApp(null)}>
                <ul className="retro-window-list">
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <strong>{project.title}</strong>
                      <span>{project.summary}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/projects">All projects →</Link>
              </RetroWindow>
            ) : null}

            {openApp === "github" ? (
              <RetroWindow title="GitHub" onClose={() => setOpenApp(null)}>
                {githubReady ? (
                  <p>
                    Open the GitHub profile for {profile.shortName}.
                    <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                      {profile.githubUrl}
                    </a>
                  </p>
                ) : (
                  <p>The GitHub profile link will go here once it is added.</p>
                )}
              </RetroWindow>
            ) : null}

            {openApp === "resume" ? (
              <RetroWindow title="Resume" onClose={() => setOpenApp(null)}>
                <p>Open the current resume PDF.</p>
                <a href={profile.resumePath} target="_blank" rel="noreferrer">
                  Open resume
                </a>
              </RetroWindow>
            ) : null}

            {openApp === "terminal" ? (
              <RetroWindow title="Terminal" onClose={() => setOpenApp(null)}>
                <TerminalApp profile={profile} projects={projects} />
              </RetroWindow>
            ) : null}

            {openApp === "cloud" ? (
              <RetroWindow title="Cloud" onClose={() => setOpenApp(null)}>
                <p>
                  Cloud and fullstack work: services, deployment, and the systems
                  behind the interface.
                </p>
                <a href="#projects">See selected work</a>
              </RetroWindow>
            ) : null}

            {openApp === "about" ? (
              <RetroWindow title="About" onClose={() => setOpenApp(null)}>
                <ul className="retro-about-bullets">
                  {profile.bio.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{profile.bio.closing}</p>
                <p>
                  {profile.status} · {profile.location}
                </p>
              </RetroWindow>
            ) : null}

            {openApp === "bin" ? (
              <RetroWindow title="Recycle Bin" onClose={() => setOpenApp(null)}>
                <p>The Recycle Bin is empty.</p>
              </RetroWindow>
            ) : null}

            <div className="retro-taskbar">
              <div className="retro-start-wrap" ref={startRef}>
                <button
                  type="button"
                  className="retro-start"
                  aria-expanded={startOpen}
                  aria-controls="retro-start-menu"
                  onClick={() => setStartOpen((openMenu) => !openMenu)}
                >
                  Start
                </button>
                {startOpen ? (
                  <div className="retro-start-menu" id="retro-start-menu">
                    {desktopIcons.map((icon) => (
                      <button key={icon.id} type="button" onClick={() => open(icon.id)}>
                        {icon.label}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
              <span className="retro-clock">{clock}</span>
            </div>
          </div>
        </div>

        <div className="retro-glare" aria-hidden="true" />
      </div>
      <figcaption className="sr-only">
        Interactive retro MC-98 computer. The desktop icons open Projects, GitHub,
        Resume, Terminal, Cloud, and About.
      </figcaption>
    </figure>
  );
}
