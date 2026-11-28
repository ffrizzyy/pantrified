"use client";

import { useEffect } from "react";
import { withBasePath } from "@/lib/basePath";
import { LEGAL, LEGAL_PATHS, LEGAL_UPDATED, REPO_URL, type LegalKind } from "@/lib/legal";
import { useUi } from "@/lib/ui";
import { Icon } from "./Icon";

export function LegalPage({ kind }: { kind: LegalKind }) {
  const { copy, locale, setLocale } = useUi();
  const doc = LEGAL[locale][kind];
  const labels: Record<LegalKind, string> = {
    privacy: copy.settings.legalPrivacy,
    terms: copy.settings.legalTerms,
    cookies: copy.settings.legalCookies,
  };
  const others = (Object.keys(LEGAL_PATHS) as LegalKind[]).filter((item) => item !== kind);

  useEffect(() => {
    // Next writes the route's static <title> after hydration, so wait a frame
    // before applying the active language.
    const frame = requestAnimationFrame(() => {
      document.title = `${doc.title} · ${copy.brand.name}`;
    });
    return () => cancelAnimationFrame(frame);
  }, [doc.title, copy.brand.name]);

  return (
    <div className="legal-page">
      <a className="skip-link" href="#main">
        {copy.nav.skip}
      </a>

      <header className="legal-bar">
        <a className="legal-brand" href={withBasePath("/")}>
          <img className="brand-icon" src={withBasePath("/icon.svg")} alt="" width={32} height={32} />
          <span className="wordmark">{copy.brand.name}</span>
        </a>

        <div className="legal-actions">
          <div className="segmented legal-lang" role="group" aria-label={copy.settings.languageTitle}>
            <button
              type="button"
              className={locale === "id" ? "on" : ""}
              aria-pressed={locale === "id"}
              onClick={() => setLocale("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={locale === "en" ? "on" : ""}
              aria-pressed={locale === "en"}
              onClick={() => setLocale("en")}
            >
              EN
            </button>
          </div>
          <a className="btn btn-ghost legal-home" href={withBasePath("/")} aria-label={copy.legal.backToApp}>
            <Icon name="back" size={16} />
            <span>{copy.legal.backToApp}</span>
          </a>
        </div>
      </header>

      <main className="legal-main" id="main" tabIndex={-1}>
        <p className="legal-eyebrow">{copy.legal.eyebrow}</p>
        <h1 className="legal-title">{doc.title}</h1>
        <p className="legal-meta">
          {copy.legal.updated} {LEGAL_UPDATED}
          <span aria-hidden="true"> · </span>
          {copy.legal.appliesTo}
        </p>
        <p className="legal-intro">{doc.intro}</p>

        <nav className="legal-nav" aria-label={copy.legal.otherDocs}>
          <span className="legal-nav-label" aria-hidden="true">
            {copy.legal.otherDocs}
          </span>
          {others.map((item) => (
            <a key={item} href={withBasePath(LEGAL_PATHS[item])}>
              {labels[item]}
            </a>
          ))}
        </nav>

        <article className="legal-body">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>

        <footer className="legal-foot">
          <a href={withBasePath("/")}>{copy.legal.backToApp}</a>
          <a href={REPO_URL} target="_blank" rel="noreferrer">
            {copy.legal.openSource}
          </a>
          <span>{copy.legal.note}</span>
        </footer>
      </main>
    </div>
  );
}
