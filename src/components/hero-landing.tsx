import type { Profile, Project } from "../../content/schema";
import { isVerifiedUrl } from "@/lib/content-helpers";
import { RetroPc } from "./retro-pc";

export function HeroLanding({
  profile,
  projects,
}: {
  profile: Profile;
  projects: Project[];
}) {
  const hasGithub = isVerifiedUrl(profile.githubUrl);
  const hasLinkedin = isVerifiedUrl(profile.linkedinUrl);

  return (
    <section id="home" className="hero page-wrap">
      <div className="hero-stage">
        <div className="hero-identity">
          <p className="hero-kicker">
            <i className="status-dot" aria-hidden="true" />
            {profile.status}
            <span aria-hidden="true"> · </span>
            {profile.location}
          </p>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-line">{profile.headline}</p>
          <div className="hero-actions">
            <a className="btn" href="#projects">
              See selected work
            </a>
            <a className="btn-ghost" href={profile.resumePath}>
              Resume
            </a>
            <a className="btn-ghost" href="#contact">
              Contact
            </a>
          </div>
          {hasGithub || hasLinkedin ? (
            <p className="hero-socials">
              {hasGithub ? (
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              ) : null}
              {hasLinkedin ? (
                <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              ) : null}
            </p>
          ) : null}
        </div>
        <RetroPc profile={profile} projects={projects} />
      </div>
    </section>
  );
}
