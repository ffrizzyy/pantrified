"use client";

import dynamic from "next/dynamic";
import { SAMPLES } from "@/lib/data";
import { withBasePath } from "@/lib/basePath";
import { useCopy } from "@/lib/ui";
import { useMediaQuery } from "@/lib/useMedia";
import { FoodArt } from "../FoodArt";
import { Icon, type IconName } from "../Icon";

const PantryScene = dynamic(() => import("../three/PantryScene"), { ssr: false });

const STEP_ICONS: IconName[] = ["camera", "wallet", "basket"];

export function Home({
  onStart,
  onSample,
  hasSession,
  onResume,
}: {
  onStart: () => void;
  onSample: (id: string) => void;
  hasSession: boolean;
  onResume: () => void;
}) {
  const copy = useCopy();
  const wide = useMediaQuery("(min-width: 1024px)");

  return (
    <div className="screen-inner home">
      <header className="home-head mob">
        <span className="brand-home">
          <img className="brand-icon" src={withBasePath("/icon.svg")} alt="" width={32} height={32} />
          <span className="wordmark">{copy.brand.name}</span>
        </span>
      </header>

      <section className="hero">
        <FoodArt
          plain
          art={0}
          className="hero-art mob"
          scale={1.05}
          cx={64}
          cy={30}
          label={copy.home.heroArtLabel}
        />

        <div className="hero-copy">
          <h1>{copy.home.heroTitle}</h1>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onStart}>
              <Icon name="camera" size={20} />
              {copy.home.cta}
            </button>
            {hasSession && (
              <button type="button" className="btn btn-ghost btn-lg" onClick={onResume}>
                <Icon name="clock" size={18} />
                {copy.home.resumeTitle}
              </button>
            )}
          </div>
        </div>

        <div className="hero-visual desk" aria-hidden={!wide}>
          {wide && <PantryScene className="hero-scene" />}
          <span className="scene-caption">{copy.home.sceneCaption}</span>
          <span className="scene-hint">{copy.desktop.sceneHint}</span>
        </div>
      </section>

      <section className="home-section">
        <div className="section-head">
          <h2>{copy.home.samplesTitle}</h2>
          <span className="chip chip-static chip-mini">{copy.home.samplesNote}</span>
        </div>
        <div className="hscroll" role="list">
          {SAMPLES.map((sample) => {
            const meta = copy.samples[sample.id];
            return (
              <button
                key={sample.id}
                type="button"
                role="listitem"
                className="sample-card"
                onClick={() => onSample(sample.id)}
              >
                <span className={`sample-art sample-${sample.id}`}>
                  <span className="sample-emoji" aria-hidden="true">
                    {meta.emoji}
                  </span>
                  <span className="sample-scrim" aria-hidden="true" />
                  <span className="sample-title">{meta.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="home-section home-how">
        <div className="section-head">
          <h2>{copy.home.howTitle}</h2>
        </div>
        <ol className="steps-list">
          {copy.home.how.map((step, index) => (
            <li key={step.title}>
              <span className="step-icon" aria-hidden="true">
                <Icon name={STEP_ICONS[index] ?? "leaf"} size={18} />
              </span>
              <strong>{step.title}</strong>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
