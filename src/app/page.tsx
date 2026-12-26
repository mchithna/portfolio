import { certifications } from "../../content/certifications";
import { education } from "../../content/education";
import { profile } from "../../content/profile";
import { projects } from "../../content/projects";
import { CopyEmail } from "@/components/copy-email";
import { LocalTime } from "@/components/local-time";
import Link from "next/link";
import { ProjectList } from "@/components/project-list";
import { SpecimenPlate } from "@/components/specimen-plate";

const headlineLines = [
  "Designing cloud-native",
  "systems, security-first",
  "backends, and clean",
  "architectures—from spec",
  "to shipped product.",
];

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const featured = certifications.filter((item) => item.featured);
  const badges = certifications.filter((item) => !item.featured);

  return (
    <main id="main">
      <section id="home" className="hero page-wrap">
        <div className="meta-bar">
          <LocalTime
            timezone={profile.timezone}
            location={profile.location}
            utcLabel={profile.utcLabel}
          />
          <span>
            <i className="status-dot" aria-hidden="true" />
            {profile.status}
          </span>
        </div>

        <div className="specimen-stage" data-motion="specimen-stage">
          <div className="hero-copy">
            <h1>
              <span className="headline-flow">{profile.headline}</span>
              <span className="headline-lines" aria-hidden="true">
                {headlineLines.map((line) => (
                  <span className="line-mask" key={line}>
                    <span className="line">{line}</span>
                  </span>
                ))}
              </span>
            </h1>
            <p className="hero-bio">{profile.bio}</p>
            <div className="hero-actions">
              <a className="btn" href="#projects">
                View Projects ↓
              </a>
              <span className="btn-ghost">GitHub ↗ · {profile.githubUrl}</span>
              <span className="btn-ghost">LinkedIn ↗ · {profile.linkedinUrl}</span>
            </div>
            <div className="specimen-beats">
              <article>
                <p className="stamp">01 · Spec</p>
                <p>[TODO] How you start from schemas, contracts, and constraints.</p>
              </article>
              <article>
                <p className="stamp">02 · Boundaries</p>
                <p>[TODO] How you draw security and service boundaries.</p>
              </article>
              <article>
                <p className="stamp">03 · Ship</p>
                <p>[TODO] How you lead a build through to a shipped product.</p>
              </article>
            </div>
          </div>
          <div className="specimen-sticky">
            <SpecimenPlate />
          </div>
        </div>
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="projects" className="section page-wrap">
        <div className="section-head section-head-row">
          <div>
            <p className="section-index">02 / Projects</p>
            <h2>
              <span className="line-mask">
                <span className="line">Selected work.</span>
              </span>
            </h2>
          </div>
          <Link className="btn" href="/projects">
            All projects →
          </Link>
        </div>
        <ProjectList projects={featuredProjects} variant="featured" />
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="certifications" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">03 / Certifications</p>
          <h2>
            <span className="line-mask">
              <span className="line">Credentials, courses, and badges.</span>
            </span>
          </h2>
        </div>
        <div className="cert-featured">
          {featured.map((item) => (
            <article className="cert-card" key={item.id}>
              <p className="stamp">{item.date}</p>
              <h3>{item.name}</h3>
              <p>{item.issuer}</p>
              <p className="stamp">Verify Credential ↗ · {item.verifyUrl}</p>
            </article>
          ))}
        </div>
        <div className="cert-grid" style={{ marginTop: "1rem" }}>
          {badges.map((item) => (
            <article className="cert-card" key={item.id}>
              <p className="stamp">{item.date}</p>
              <h3>{item.name}</h3>
              <p>{item.issuer}</p>
            </article>
          ))}
        </div>
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="education" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">04 / Education</p>
          <h2>
            <span className="line-mask">
              <span className="line">Degree and campus leadership.</span>
            </span>
          </h2>
        </div>
        <div className="edu-grid">
          <article className="degree-block">
            <p className="stamp">{education.degree.period}</p>
            <h3>{education.degree.institution}</h3>
            <p>{education.degree.program}</p>
            <ul>
              {education.degree.modules.map((module, index) => (
                <li key={`${module}-${index}`}>{module}</li>
              ))}
            </ul>
          </article>
          <div>
            <p className="stamp">Clubs & community</p>
            <div className="project-list">
              {education.clubs.map((club) => (
                <article className="club-card" key={`${club.name}-${club.role}`}>
                  <p className="stamp">{club.period}</p>
                  <h3>{club.name}</h3>
                  <p>{club.role}</p>
                  <p>{club.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="contact" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">05 / Contact</p>
          <h2>
            <span className="line-mask">
              <span className="line">Internship availability.</span>
            </span>
          </h2>
        </div>
        <div className="contact-panel">
          <p>{profile.availability}</p>
          <p>{profile.email}</p>
          <div className="contact-row">
            <CopyEmail email={profile.email} />
            <span className="btn-ghost">GitHub ↗ · {profile.githubUrl}</span>
            <span className="btn-ghost">LinkedIn ↗ · {profile.linkedinUrl}</span>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-wrap">
          {profile.name} · {profile.location}
        </div>
      </footer>
    </main>
  );
}
