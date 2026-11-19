"use client";

import { withBasePath } from "@/lib/basePath";
import { useCopy } from "@/lib/ui";

export function ConsentBar({ onAllow, onLater }: { onAllow: () => void; onLater: () => void }) {
  const copy = useCopy();

  return (
    <aside
      className="consent-bar"
      role="region"
      aria-labelledby="consent-title"
      aria-describedby="consent-body"
    >
      <strong id="consent-title">{copy.consent.title}</strong>
      <p id="consent-body">
        {copy.consent.body} <a href={withBasePath("/privasi/")}>{copy.consent.privacy}</a>
      </p>
      <div className="consent-actions">
        <button type="button" className="btn btn-ghost" onClick={onLater}>
          {copy.consent.later}
        </button>
        <button type="button" className="btn btn-primary" onClick={onAllow}>
          {copy.consent.allow}
        </button>
      </div>
    </aside>
  );
}
