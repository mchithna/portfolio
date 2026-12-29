import type { ReactNode } from "react";
import { isEmailReady, isHttpUrl } from "@/lib/content-links";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .5A11.5 11.5 0 0 0 8.2 22.9c.6.1.8-.2.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3.1 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .4.2.7.8.6A11.5 11.5 0 0 0 12 .5Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.4 9.2H3.6V20h2.8V9.2ZM5 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 5 4Zm15.4 9.3c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5 1-2.9 1.6V9.2h-2.8c0 .8 0 10.8 0 10.8h2.8v-6c0-.3 0-.7.1-1 .3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h2.8v-6.7Z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        d="M3.5 6.5h17v11h-17z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        d="m4 7 8 6 8-6"
      />
    </svg>
  );
}

function SocialControl({
  href,
  label,
  ready,
  children,
}: {
  href: string;
  label: string;
  ready: boolean;
  children: ReactNode;
}) {
  if (!ready) {
    return (
      <button className="icon-btn social-btn" type="button" disabled aria-label={`${label} link pending`}>
        {children}
      </button>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      className="icon-btn social-btn"
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function SocialLinks({
  githubUrl,
  linkedinUrl,
  email,
  showEmail = false,
}: {
  githubUrl: string;
  linkedinUrl: string;
  email?: string;
  showEmail?: boolean;
}) {
  return (
    <div className="social-links">
      <SocialControl href={githubUrl} label="GitHub" ready={isHttpUrl(githubUrl)}>
        <GitHubIcon />
      </SocialControl>
      <SocialControl href={linkedinUrl} label="LinkedIn" ready={isHttpUrl(linkedinUrl)}>
        <LinkedInIcon />
      </SocialControl>
      {showEmail && email ? (
        <SocialControl
          href={`mailto:${email}`}
          label="Email"
          ready={isEmailReady(email)}
        >
          <MailIcon />
        </SocialControl>
      ) : null}
    </div>
  );
}
