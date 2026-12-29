import { certifications } from "../../content/certifications";
import { education } from "../../content/education";
import { profile } from "../../content/profile";
import { projects } from "../../content/projects";
import { CertCards } from "@/components/cert-cards";
import { ContactMail } from "@/components/contact-mail";
import { EducationLog } from "@/components/education-log";
import { HeroLanding } from "@/components/hero-landing";
import { ProjectsMonitor } from "@/components/projects-monitor";
import Link from "next/link";

export default function HomePage() {
  return (
    <main id="main">
      <HeroLanding profile={profile} projects={projects} />

      <section id="projects" className="section page-wrap">
        <div className="section-head section-head-row">
          <div>
            <p className="section-index">Projects</p>
            <h2>Load a cartridge.</h2>
          </div>
          <Link className="btn" href="/projects">
            All projects
          </Link>
        </div>
        <ProjectsMonitor projects={projects} />
      </section>

      <section id="certifications" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">Certifications</p>
          <h2>Collectible credentials.</h2>
        </div>
        <CertCards items={certifications} />
      </section>

      <section id="education" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">Education</p>
          <h2>Commit history.</h2>
        </div>
        <EducationLog education={education} />
      </section>

      <section id="contact" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">Contact</p>
          <h2>Compose a message.</h2>
        </div>
        <ContactMail profile={profile} />
      </section>

      <footer className="site-footer">
        <div className="page-wrap">
          {profile.name} · {profile.location}
        </div>
      </footer>
    </main>
  );
}
