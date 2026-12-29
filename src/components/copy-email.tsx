"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("failed");
      window.setTimeout(() => setStatus("idle"), 2500);
    }
  }

  const label =
    status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy email";
  const announcement =
    status === "copied"
      ? "Email address copied to clipboard."
      : status === "failed"
        ? "Could not copy email address. Please copy it manually."
        : "";

  return (
    <>
      <button className="btn-ghost" type="button" onClick={copy}>
        {label}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  );
}
