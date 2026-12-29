"use client";

import { useState, type FormEvent } from "react";
import type { Profile } from "../../content/schema";
import { isEmailReady } from "@/lib/content-links";
import { CopyEmail } from "./copy-email";
import { LocalTime } from "./local-time";
import { OsWindow } from "./os-window";
import { SocialLinks } from "./social-links";

export function ContactMail({ profile }: { profile: Profile }) {
  const ready = isEmailReady(profile.email);
  const [subject, setSubject] = useState("Internship inquiry");
  const [message, setMessage] = useState("");
  const [hint, setHint] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) {
      setHint("Email is not published yet.");
      return;
    }
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = href;
    setHint("Your mail app should open with this draft.");
  }

  return (
    <div className="contact-mail">
      <OsWindow title="compose.mail" labelledBy="contact-window-title">
        <form className="mail-form" onSubmit={onSubmit}>
          <label>
            To
            <input value={profile.email} readOnly />
          </label>
          <label>
            Subject
            <input
              name="subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              autoComplete="off"
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={6}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
          </label>
          <div className="hero-actions">
            <button className="btn" type="submit" disabled={!ready}>
              Send
            </button>
            {ready ? <CopyEmail email={profile.email} /> : null}
            <a className="btn-ghost" href={profile.resumePath}>
              resume.pdf
            </a>
          </div>
          {hint ? <p className="mail-hint">{hint}</p> : null}
          {!ready ? (
            <p className="mail-hint">The send action stays off until a real email is added.</p>
          ) : null}
        </form>
      </OsWindow>

      <aside className="contact-side">
        <p className="os-label">Desktop shortcuts</p>
        <SocialLinks
          githubUrl={profile.githubUrl}
          linkedinUrl={profile.linkedinUrl}
          email={profile.email}
          showEmail
        />
        <p className="os-label">
          Currently in {profile.location} ·{" "}
          <LocalTime timezone={profile.timezone} location="" utcLabel="" />
        </p>
        <p>{profile.availability}</p>
      </aside>
    </div>
  );
}
