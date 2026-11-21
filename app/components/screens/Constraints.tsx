"use client";

import { rp, toolLabel } from "@/lib/format";
import { useCopy } from "@/lib/ui";
import type { Profile } from "@/lib/types";
import { Icon } from "../Icon";

export function Constraints({
  profile,
  onChange,
  onSubmit,
  onBack,
  onOpenEquipment,
  itemCount,
}: {
  profile: Profile;
  onChange: (patch: Partial<Profile>) => void;
  onSubmit: () => void;
  onBack: () => void;
  onOpenEquipment: () => void;
  itemCount: number;
}) {
  const copy = useCopy();
  const perMeal = profile.budget / Math.max(1, profile.meals);
  const diets = [
    ["none", copy.constraints.diets.none],
    ["vegetarian", copy.constraints.diets.vegetarian],
    ["vegan", copy.constraints.diets.vegan],
  ] as const;

  return (
    <div className="screen-inner">
      <button type="button" className="back" onClick={onBack}>
        <Icon name="back" size={18} />
        {copy.constraints.back}
      </button>
      <h1 className="screen-title">{copy.constraints.title}</h1>
      <p className="screen-sub">{copy.constraints.sub(itemCount)}</p>

      <div className="form-grid">
        <section className="panel budget-panel">
          <label className="panel-title" htmlFor="budget">
            {copy.constraints.budgetLabel}
          </label>
          <div className="money-input">
            <span>{copy.common.rupiahPrefix}</span>
            <input
              id="budget"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={profile.budget.toLocaleString("id-ID")}
              onChange={(e) => onChange({ budget: Number(e.target.value.replace(/\D/g, "")) || 0 })}
              onBlur={() => {
                if (profile.budget < 5000) onChange({ budget: 5000 });
              }}
            />
          </div>
          <div className="segmented" role="group" aria-label={copy.constraints.budgetLabel}>
            {[15000, 25000, 40000].map((value) => (
              <button
                key={value}
                type="button"
                className={profile.budget === value ? "on" : ""}
                aria-pressed={profile.budget === value}
                onClick={() => onChange({ budget: value })}
              >
                {rp(value)}
              </button>
            ))}
          </div>
          <p className="per-meal-chip">
            <Icon name="leaf" size={14} />
            {copy.constraints.perMealNote(rp(perMeal))}
          </p>
        </section>

        <section className="panel preferences-panel">
          <h2 className="panel-title">{copy.constraints.preferencesTitle}</h2>

          <div className="pref-grid">
            <div className="field-block pref-meals">
              <span className="field-label">{copy.constraints.mealsLabel}</span>
              <div className="segmented" role="group" aria-label={copy.a11y.meals}>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={profile.meals === n ? "on" : ""}
                    aria-pressed={profile.meals === n}
                    onClick={() => onChange({ meals: n })}
                  >
                    {copy.constraints.meals(n)}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-block pref-kcal">
              <span className="field-label">{copy.constraints.kcalLabel}</span>
              <div className="segmented" role="group" aria-label={copy.constraints.kcalLabel}>
                {[450, 600, 750].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={profile.kcalTarget === value ? "on" : ""}
                    aria-pressed={profile.kcalTarget === value}
                    onClick={() => onChange({ kcalTarget: value })}
                  >
                    {copy.constraints.kcalOption(value)}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-block pref-cook">
              <span className="field-label">{copy.constraints.cookLabel}</span>
              <div className="segmented" role="group" aria-label={copy.constraints.cookLabel}>
                {[15, 30, 45].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={profile.maxCook === value ? "on" : ""}
                    aria-pressed={profile.maxCook === value}
                    onClick={() => onChange({ maxCook: value })}
                  >
                    {copy.constraints.cookOption(value)}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-block pref-diet">
              <span className="field-label" id="diet-label">
                {copy.constraints.dietLabel}
              </span>
              <div className="segmented" role="group" aria-labelledby="diet-label">
                {diets.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={profile.diet === value ? "on" : ""}
                    aria-pressed={profile.diet === value}
                    onClick={() => onChange({ diet: value })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="panel kitchen-panel">
          <h2 className="panel-title">{copy.constraints.kitchenTitle}</h2>
          <div className="panel-rows">
            <button type="button" className="row-button" onClick={onOpenEquipment}>
              <span>
                <strong>{copy.constraints.equipmentTitle}</strong>
                <span className="muted">
                  {copy.constraints.equipmentSummary(
                    profile.equipment.length,
                    toolLabel(profile.equipment, copy.common.equipment),
                  )}
                </span>
              </span>
              <Icon name="chevron" size={18} />
            </button>

            <div className="switch-row">
              <span>
                <strong>{copy.constraints.staplesTitle}</strong>
                <span className="muted">{copy.constraints.staplesBody}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={profile.staples}
                aria-label={copy.a11y.staples}
                className={`switch ${profile.staples ? "on" : ""}`}
                onClick={() => onChange({ staples: !profile.staples })}
              >
                <span />
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="sticky-cta">
        <div className="cta-inner">
          <button type="button" className="btn btn-primary btn-block" onClick={onSubmit}>
            {copy.constraints.submit}
            <Icon name="chevron" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
