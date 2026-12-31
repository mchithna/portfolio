"use client";

import { useEffect, useMemo, useState } from "react";
import type {
  Certification,
  CertificationCategory,
} from "../../content/schema";
import { isPlaceholder, isVerifiedUrl } from "@/lib/content-helpers";
import { MediaPlaceholder } from "./media-placeholder";

const categoryMeta: Record<
  CertificationCategory,
  { filterLabel: string; badgeLabel: string }
> = {
  certification: {
    filterLabel: "Certifications",
    badgeLabel: "Professional Certification",
  },
  course: {
    filterLabel: "Courses",
    badgeLabel: "Course Completion",
  },
  badge: {
    filterLabel: "Badges",
    badgeLabel: "Learning Badge",
  },
};

function resolveCategory(cert: Certification): CertificationCategory {
  if (cert.category) return cert.category;
  return cert.featured ? "certification" : "course";
}

function CredentialMark({
  cert,
  category,
}: {
  cert: Certification;
  category: CertificationCategory;
}) {
  const hasLogo = isVerifiedUrl(cert.logoSrc, { allowRelative: true });

  return (
    <span
      className="cred-icon-box"
      data-category={category}
      data-has-logo={hasLogo ? "true" : undefined}
      data-tone={hasLogo ? (cert.logoTone ?? "light") : undefined}
    >
      {hasLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={cert.logoSrc} alt="" />
      ) : (
        <CredentialIcon category={category} />
      )}
    </span>
  );
}

function CredentialIcon({ category }: { category: CertificationCategory }) {
  if (category === "certification") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="9" r="5.5" />
        <path d="M9 13.8L7.5 21l4.5-2.4L16.5 21 15 13.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (category === "badge") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3l7.5 3.2v5.4c0 4.6-3.2 8.2-7.5 9.4-4.3-1.2-7.5-4.8-7.5-9.4V6.2L12 3z" strokeLinejoin="round" />
        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 3.5h8.5L19 8v12.5H6z" strokeLinejoin="round" />
      <path d="M14 3.5V8.5h5M9 12.5h6M9 16h4.5" strokeLinecap="round" />
    </svg>
  );
}

function CredentialDetailBody({
  cert,
  onEnlarge,
}: {
  cert: Certification;
  onEnlarge: (image: { src: string; alt: string }) => void;
}) {
  const category = resolveCategory(cert);
  const meta = categoryMeta[category];
  const hasVerify = isVerifiedUrl(cert.verifyUrl);
  const hasImage = isVerifiedUrl(cert.imageSrc, { allowRelative: true });
  const imageAlt = cert.imageAlt ?? `Certificate preview for ${cert.name}`;

  return (
    <div className="cred-detail-content">
      <div className="cred-detail-head">
        <div className="project-dialog-badges">
          <span
            className={
              category === "certification"
                ? "retro-chip retro-chip-teal"
                : category === "badge"
                  ? "retro-chip retro-chip-orange"
                  : "retro-chip"
            }
          >
            {meta.badgeLabel}
          </span>
          {hasVerify ? (
            <span className="retro-chip retro-chip-green">
              <span aria-hidden="true">✓</span> Verified link available
            </span>
          ) : null}
        </div>
        <div className="cred-detail-identity">
          <CredentialMark cert={cert} category={category} />
          <h3 className="cred-detail-title">{cert.name}</h3>
        </div>
      </div>

      <dl className="cred-dl">
        <dt>Issuer</dt>
        <dd>{cert.issuer}</dd>
        <dt>Issued</dt>
        <dd>{cert.date}</dd>
        {cert.expiryDate ? (
          <>
            <dt>Expires</dt>
            <dd>{cert.expiryDate}</dd>
          </>
        ) : null}
        {cert.credentialId && !isPlaceholder(cert.credentialId) ? (
          <>
            <dt>Credential ID</dt>
            <dd style={{ fontFamily: "var(--font-mono), monospace", fontSize: "0.84rem" }}>
              {cert.credentialId}
            </dd>
          </>
        ) : null}
        <dt>Type</dt>
        <dd>{meta.badgeLabel}</dd>
      </dl>

      {cert.summary ? (
        <div>
          <h4 className="project-dialog-label" style={{ marginBottom: "0.3rem" }}>
            What it covers
          </h4>
          <p className="project-dialog-text">{cert.summary}</p>
        </div>
      ) : null}

      <div className="cred-preview-box">
        {hasImage ? (
          <button
            type="button"
            className="project-dialog-shot-btn"
            aria-label={`Enlarge document: ${imageAlt}`}
            onClick={() => onEnlarge({ src: cert.imageSrc!, alt: imageAlt })}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cert.imageSrc} alt={imageAlt} loading="lazy" />
          </button>
        ) : (
          <MediaPlaceholder label="Coming soon" />
        )}
      </div>

      {hasVerify ? (
        <a
          className="cred-verify-link"
          href={cert.verifyUrl}
          target="_blank"
          rel="noreferrer"
        >
          Verify credential ↗
        </a>
      ) : (
        <p className="project-dialog-pending">
          Verification link will appear here once added to content/certifications.ts.
        </p>
      )}
    </div>
  );
}

export function CredentialManager({
  certifications,
}: {
  certifications: Certification[];
}) {
  const [filter, setFilter] = useState<"all" | CertificationCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(certifications[0]?.id ?? "");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const presentCategories = useMemo(() => {
    const counts: Partial<Record<CertificationCategory, number>> = {};
    certifications.forEach((cert) => {
      const cat = resolveCategory(cert);
      counts[cat] = (counts[cat] ?? 0) + 1;
    });
    return (["certification", "course", "badge"] as CertificationCategory[]).filter(
      (cat) => (counts[cat] ?? 0) > 0,
    ).map((cat) => ({ category: cat, count: counts[cat] ?? 0 }));
  }, [certifications]);

  const visible = useMemo(() => {
    if (filter === "all") return certifications;
    return certifications.filter((cert) => resolveCategory(cert) === filter);
  }, [certifications, filter]);

  const activeCert = useMemo(
    () => visible.find((item) => item.id === selectedId) ?? visible[0] ?? null,
    [selectedId, visible],
  );

  useEffect(() => {
    if (!lightboxImage) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxImage(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImage]);

  if (certifications.length === 0) {
    return (
      <div className="cred-manager">
        <div className="cred-toolbar">
          <span>CREDMGR.EXE</span>
          <span>0 ITEMS REGISTERED</span>
        </div>
        <p className="project-dialog-pending" style={{ padding: "1.25rem" }}>
          No credentials have been added yet.
        </p>
      </div>
    );
  }

  return (
    <div className="cred-manager">
      <div className="cred-toolbar">
        <div className="cred-toolbar-group">
          <i className="os-led os-led-teal" aria-hidden="true" />
          <span>CREDMGR.EXE</span>
        </div>
        {presentCategories.length > 1 ? (
          <div className="cred-filters" role="group" aria-label="Filter credentials by category">
            <button
              type="button"
              className="cred-filter-btn"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              All <span className="os-filter-count">({certifications.length})</span>
            </button>
            {presentCategories.map(({ category, count }) => (
              <button
                key={category}
                type="button"
                className="cred-filter-btn"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {categoryMeta[category].filterLabel}{" "}
                <span className="os-filter-count">({count})</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="cred-layout">
        <ul className="cred-list" aria-label="Credential registry">
          {visible.map((cert) => {
            const category = resolveCategory(cert);
            const meta = categoryMeta[category];
            const isSelected = activeCert?.id === cert.id;
            const hasVerify = isVerifiedUrl(cert.verifyUrl);

            return (
              <li key={cert.id} className="cred-list-item">
                <button
                  type="button"
                  className="cred-row-btn"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(cert.id)}
                >
                  <CredentialMark cert={cert} category={category} />
                  <span className="cred-row-body">
                    <span className="cred-row-title">{cert.name}</span>
                    <span className="cred-row-issuer">{cert.issuer}</span>
                    <span className="cred-row-meta">
                      <span>{meta.badgeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.date}</span>
                      {hasVerify ? (
                        <span className="retro-chip retro-chip-green">
                          <span aria-hidden="true">✓</span> Verified
                        </span>
                      ) : null}
                    </span>
                  </span>
                </button>

                {isSelected ? (
                  <div className="cred-inline-detail">
                    <CredentialDetailBody
                      cert={cert}
                      onEnlarge={setLightboxImage}
                    />
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <aside
          className="cred-desktop-detail"
          aria-label="Selected credential details"
          aria-live="polite"
        >
          {activeCert ? (
            <CredentialDetailBody
              cert={activeCert}
              onEnlarge={setLightboxImage}
            />
          ) : null}
        </aside>
      </div>

      {lightboxImage ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged credential preview"
          onClick={() => setLightboxImage(null)}
        >
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightboxImage.src} alt={lightboxImage.alt} />
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
              <span className="project-dialog-bar-title">{lightboxImage.alt}</span>
              <button
                type="button"
                className="project-dialog-close"
                onClick={() => setLightboxImage(null)}
              >
                Close [×]
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
