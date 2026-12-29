"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "../../content/profile";

const links = [
  { href: "/projects", id: "projects", label: "Projects" },
  { href: "/#certifications", id: "certifications", label: "Certifications" },
  { href: "/#education", id: "education", label: "Education" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sectionActive, setSectionActive] = useState("home");
  const [dark, setDark] = useState(false);
  const onProjectsRoute = pathname.startsWith("/projects");
  const active = onProjectsRoute ? "projects" : sectionActive;

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const nextDark = stored === "dark";
    document.documentElement.classList.toggle("dark", nextDark);
    const timeout = window.setTimeout(() => setDark(nextDark), 0);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (onProjectsRoute) return;

    const ids = ["home", "projects", "certifications", "education", "contact"];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setSectionActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onProjectsRoute, pathname]);

  function toggleTheme() {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="wordmark" href="/#home">
          <span className="wordmark-mark" aria-hidden="true">
            MC
          </span>
          {profile.shortName}
        </Link>
        <nav className="nav-desktop" aria-label="Section">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "true" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="jump-menu"
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-pressed={dark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? "Lt" : "Dk"}
          </button>
          <a className="btn" href={profile.resumePath}>
            Resume
          </a>
        </div>
      </div>
      <nav
        id="jump-menu"
        className="jump-menu"
        data-open={open}
        aria-label="Jump to section"
      >
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            aria-current={active === link.id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
