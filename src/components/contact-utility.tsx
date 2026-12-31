"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Profile } from "../../content/schema";
import { isVerifiedEmail, isVerifiedUrl } from "@/lib/content-helpers";
import { CopyEmail } from "./copy-email";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

function validateClient(values: {
  name: string;
  email: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a brief message (at least 10 characters).";
  }
  return errors;
}

export function ContactUtility({
  profile,
  contactConfigured,
}: {
  profile: Profile;
  contactConfigured: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const hasEmail = isVerifiedEmail(profile.email);
  const hasGithub = isVerifiedUrl(profile.githubUrl);
  const hasLinkedin = isVerifiedUrl(profile.linkedinUrl);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState.kind === "submitting") return;

    if (!contactConfigured) {
      setSubmitState({
        kind: "error",
        message: hasEmail
          ? `The server is not set up to send form mail yet. Please email me at ${profile.email}.`
          : "The server is not set up to send form mail yet. Add Resend env vars or use a direct email link.",
      });
      return;
    }

    const errors = validateClient({ name, email, message });
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setSubmitState({ kind: "idle" });
      if (errors.name) nameRef.current?.focus();
      else if (errors.email) emailRef.current?.focus();
      else if (errors.message) messageRef.current?.focus();
      return;
    }

    setSubmitState({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fieldErrors?: FieldErrors }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitState({
          kind: "error",
          message:
            data?.error ??
            "Something went wrong. Please try again or contact me directly by email.",
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setFieldErrors({});
      startedAtRef.current = Date.now();
      setSubmitState({ kind: "success" });
    } catch {
      setSubmitState({
        kind: "error",
        message:
          "Network error while sending your message. Please try again or contact me directly by email.",
      });
    }
  }

  return (
    <div className="connect-grid">
      <div className="connect-status-panel">
        <div className="connect-bar">
          <span>CONNECT.EXE</span>
          <span>STATUS PANEL</span>
        </div>

        <div className="connect-status-body">
          <p className="connect-state-line">
            <i className="os-led" aria-hidden="true" />
            <span>Connection status · Open to conversations</span>
          </p>

          <h3 className="connect-headline">{profile.status}</h3>

          <div className="connect-links">
            <p className="connect-links-title">Direct channels</p>

            {hasEmail ? (
              <div className="connect-email-row">
                <a
                  className="connect-direct-link"
                  href={`mailto:${profile.email}`}
                >
                  <span>Email · {profile.email}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <CopyEmail email={profile.email} />
              </div>
            ) : (
              <p className="connect-pending-note">
                Direct email address pending — add your email in content/profile.ts.
              </p>
            )}

            {hasGithub ? (
              <a
                className="connect-direct-link"
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}

            {hasLinkedin ? (
              <a
                className="connect-direct-link"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : null}

            <a
              className="connect-direct-link"
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
            >
              <span>Resume (PDF)</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="connect-form-panel">
        <div className="connect-form-bar">
          <span>NEW_MESSAGE.MSG</span>
          <span>COMPOSE</span>
        </div>

        <div className="connect-form-body">
          {!contactConfigured ? (
            <p className="connect-config-notice">
              The message form is not sending yet — add{" "}
              <code>RESEND_API_KEY</code> and <code>CONTACT_TO_EMAIL</code> to{" "}
              <code>.env.local</code> (template: <code>env.local.example</code>, guide:{" "}
              <code>docs/contact-form.md</code>).
              {hasEmail ? (
                <>
                  {" "}
                  Until then, email{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>{" "}
                  directly.
                </>
              ) : null}
            </p>
          ) : null}

          <form className="connect-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                className="form-input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
              />
              {fieldErrors.name ? (
                <p id="contact-name-error" className="form-error">
                  {fieldErrors.name}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                className="form-input"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
              />
              {fieldErrors.email ? (
                <p id="contact-email-error" className="form-error">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={5}
                className="form-textarea"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={
                  fieldErrors.message ? "contact-message-error" : undefined
                }
              />
              {fieldErrors.message ? (
                <p id="contact-message-error" className="form-error">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            <div className="form-hp" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="connect-submit-btn"
                disabled={
                  !contactConfigured || submitState.kind === "submitting"
                }
              >
                {submitState.kind === "submitting" ? "Sending..." : "Send message"}
              </button>
            </div>
          </form>

          <div
            className="form-feedback form-feedback-success"
            role="status"
            aria-live="polite"
          >
            {submitState.kind === "success" ? (
              <>
                <span className="form-feedback-title">Message sent</span>
                Thank you for reaching out. I&apos;ll get back to you soon.
              </>
            ) : null}
          </div>

          <div
            className="form-feedback form-feedback-error"
            role="alert"
            aria-live="assertive"
          >
            {submitState.kind === "error" ? (
              <>
                <span className="form-feedback-title">Message not sent</span>
                {submitState.message}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
