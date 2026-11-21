"use client";

import { ingredientById } from "@/lib/data";
import { qty as fmtQty } from "@/lib/format";
import { useCopy } from "@/lib/ui";
import { reviewState } from "@/lib/detect";
import type { DetectedItem } from "@/lib/types";
import { Icon } from "../Icon";

export function Review({
  items,
  excluded,
  detectionLabel,
  ignored,
  onToggle,
  onQty,
  onRemove,
  onAdd,
  onContinue,
  onBack,
}: {
  items: DetectedItem[];
  excluded: string[];
  detectionLabel: string;
  ignored: number;
  onToggle: (id: string) => void;
  onQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onContinue: () => void;
  onBack: () => void;
}) {
  const copy = useCopy();
  const active = items.filter((item) => !excluded.includes(item.id));
  const checkCount = active.filter((item) => reviewState(item.confidence) === "check").length;

  return (
    <div className="screen-inner review">
      <button type="button" className="back" onClick={onBack}>
        <Icon name="back" size={18} />
        {copy.review.back}
      </button>

      <div className="screen-head">
        <h1 className="screen-title">{copy.review.title}</h1>
        <span className="count-badge">{copy.review.count(active.length)}</span>
      </div>

      <p className="screen-sub review-sub">
        <strong>{detectionLabel}</strong>
        {checkCount > 0 && <span className="tag tag-warn">{copy.review.checkCount(checkCount)}</span>}
      </p>

      {ignored > 0 && (
        <p className="notice">
          <Icon name="info" size={16} />
          {copy.review.ignored(ignored)}
        </p>
      )}

      <div className="card list-card">
        {items.length === 0 ? (
          <p className="muted pad">{copy.review.empty}</p>
        ) : (
          items.map((item, index) => {
            const ing = ingredientById.get(item.id);
            const state = reviewState(item.confidence);
            const off = excluded.includes(item.id);
            return (
              <div
                key={item.id}
                className={`item-row ${off ? "is-off" : ""} ${state === "check" && !off ? "is-check" : ""}`}
                style={{ animationDelay: `${Math.min(index * 24, 240)}ms` }}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={!off}
                  aria-label={copy.a11y.itemToggle(ing?.name ?? item.id, !off)}
                  className="check"
                  onClick={() => onToggle(item.id)}
                >
                  {!off && (state === "check" ? <span aria-hidden="true">?</span> : <Icon name="check" size={14} />)}
                </button>
                <div className="item-main">
                  <span className="item-name">
                    {ing?.name ?? item.id}
                    {state === "check" && !off && (
                      <span className="tag tag-warn tag-inline">{copy.review.checkTag}</span>
                    )}
                  </span>
                </div>
                <div className="stepper" aria-label={copy.a11y.qty(ing?.name ?? item.id)}>
                  <button type="button" onClick={() => onQty(item.id, -1)} aria-label={copy.common.decrease}>
                    −
                  </button>
                  <span>{fmtQty(item.qty, item.unit, copy.common.units)}</span>
                  <button type="button" onClick={() => onQty(item.id, 1)} aria-label={copy.common.increase}>
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="icon-btn subtle"
                  onClick={() => onRemove(item.id)}
                  aria-label={copy.a11y.remove(ing?.name ?? item.id)}
                >
                  <Icon name="x" size={16} />
                </button>
              </div>
            );
          })
        )}
      </div>

      <button type="button" className="btn btn-ghost btn-block add-btn" onClick={onAdd}>
        <Icon name="plus" size={18} />
        {copy.review.add}
      </button>

      <div className="sticky-cta">
        <div className="cta-inner">
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={onContinue}
            disabled={active.length === 0}
          >
            {copy.review.continue}
            <Icon name="chevron" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
