import type { Profile, Project } from "../../content/schema";
import { isTodoValue, realStackLabels } from "@/lib/content-links";
import { HeroDesk } from "./hero-desk";
import { LocalTime } from "./local-time";
import { RetroPc } from "./retro-pc";
import { SocialLinks } from "./social-links";
import { StackMarquee } from "./stack-marquee";

export function HeroLanding({
  profile,
  projects,
}: {
  profile: Profile;
  projects: Project[];
}) {
  const featured = projects.find(
    (project) => project.featured && !isTodoValue(project.title),
  );
  const note = featured
    ? `ask me about ${featured.title}`
    : "ask me about selected work";
  const stack = realStackLabels(projects.map((project) => project.stack));

  return (
    <section id="home" className="hero">
      <div className="hero-field" aria-hidden="true" />
      <div className="page-wrap hero-stage">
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
          <SocialLinks
            githubUrl={profile.githubUrl}
            linkedinUrl={profile.linkedinUrl}
          />
        </div>
        <div className="hero-machine">
          <div className="hero-glow" aria-hidden="true" />
          <HeroDesk note={note} />
          <RetroPc profile={profile} projects={projects} />
        </div>
      </div>
      <div className="page-wrap hero-status">
        <p>
          <span>{profile.location}</span>
          <span aria-hidden="true"> · </span>
          <span>{profile.status}</span>
          <span aria-hidden="true"> · </span>
          <span>
            local time{" "}
            <LocalTime
              timezone={profile.timezone}
              location=""
              utcLabel=""
            />
          </span>
        </p>
      </div>
      <StackMarquee items={stack} />
    </section>
  );
}
