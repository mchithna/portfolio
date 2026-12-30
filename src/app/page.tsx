import { certifications } from "../../content/certifications";
import { education } from "../../content/education";
import { profile } from "../../content/profile";
import { projects } from "../../content/projects";
import { skills } from "../../content/skills";
import { ContactUtility } from "@/components/contact-utility";
import { CredentialManager } from "@/components/credential-manager";
import { EducationTimeline } from "@/components/education-timeline";
import { HeroLanding } from "@/components/hero-landing";
import { ProjectsArchive } from "@/components/projects-archive";
import { SkillsSection } from "@/components/skills-section";

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const contactConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim(),
  );

  return (
    <main id="main">
      <HeroLanding profile={profile} projects={featuredProjects} />

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="projects" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">02 / PROJECT ARCHIVE</p>
          <h2>
            <span className="line-mask">
              <span className="line">Selected work.</span>
            </span>
          </h2>
          <p className="section-lead">
            A collection of things I&apos;ve designed, built, explored, and
            learned from.
          </p>
        </div>
        <ProjectsArchive projects={projects} />
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="certifications" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">03 / CREDENTIAL MANAGER</p>
          <h2>
            <span className="line-mask">
              <span className="line">Credentials, courses, and badges.</span>
            </span>
          </h2>
          <p className="section-lead">
            A record of the certifications and learning milestones along the
            way.
          </p>
        </div>
        <CredentialManager certifications={certifications} />
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="education" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">04 / SYSTEM HISTORY</p>
          <h2>
            <span className="line-mask">
              <span className="line">The commits that shaped my journey.</span>
            </span>
          </h2>
          <p className="section-lead">
            Academic milestones, technical growth, and experiences beyond the
            classroom.
          </p>
        </div>
        <EducationTimeline education={education} />
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="skills" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">05 / TECHNICAL STACK</p>
          <h2>
            <span className="line-mask">
              <span className="line">Tools of the trade.</span>
            </span>
          </h2>
          <p className="section-lead">
            Core technologies and everyday tools — organized for scanning and
            mounted on the MC-98 chassis.
          </p>
        </div>
        <SkillsSection skills={skills} />
      </section>

      <hr className="rule page-wrap" data-motion="rule" />

      <section id="contact" className="section page-wrap">
        <div className="section-head">
          <p className="section-index">06 / ESTABLISH CONNECTION</p>
          <h2>
            <span className="line-mask">
              <span className="line">Let&apos;s connect.</span>
            </span>
          </h2>
          <p className="section-lead">
            Currently exploring opportunities to learn, contribute, and build.
          </p>
        </div>
        <ContactUtility
          profile={profile}
          contactConfigured={contactConfigured}
        />
      </section>

      <footer className="site-footer">
        <div className="page-wrap">
          {profile.name} · {profile.location}
        </div>
      </footer>
    </main>
  );
}
