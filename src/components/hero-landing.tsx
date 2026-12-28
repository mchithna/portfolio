import type { Profile, Project } from "../../content/schema";
import { RetroPc } from "./retro-pc";

export function HeroLanding({
  profile,
  projects,
}: {
  profile: Profile;
  projects: Project[];
}) {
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
          <h1 className="hero-name">Minal Chithna</h1>
          <p className="hero-role">Cloud and fullstack engineer</p>
          <p className="hero-line">
            Computer science undergraduate building toward software and cloud
            internships.
          </p>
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
          <p className="hero-socials">
            <span>GitHub · {profile.githubUrl}</span>
            <span>LinkedIn · {profile.linkedinUrl}</span>
          </p>
        </div>
        <RetroPc profile={profile} projects={projects} />
      </div>
    </section>
  );
}
