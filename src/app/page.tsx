import { certifications } from "../../content/certifications";
import { education } from "../../content/education";
import { profile } from "../../content/profile";
import { projects } from "../../content/projects";
import { CopyEmail } from "@/components/copy-email";
import { HeroLanding } from "@/components/hero-landing";
import Link from "next/link";
import { ProjectList } from "@/components/project-list";

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const featured = certifications.filter((item) => item.featured);
  const badges = certifications.filter((item) => !item.featured);

  return (
    <main id="main">
      <HeroLanding profile={profile} projects={featuredProjects} />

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
