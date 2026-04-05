import type { CSSProperties } from "react";
import {
  Activity,
  BriefcaseBusiness,
  ClipboardPlus,
  Gem,
  MonitorPlay,
  MoveRight,
  Rocket,
  Sparkles,
  Stethoscope,
} from "lucide-react";

import type { LandingVariant } from "@/app/_lib/landing-data";

import styles from "./landing-variant-art.module.scss";

function heroShellStyle(variant: LandingVariant): CSSProperties {
  return {
    background: `
      radial-gradient(circle at top right, ${variant.theme.heroGlow}, transparent 34%),
      radial-gradient(circle at bottom left, ${variant.theme.heroGlow}, transparent 28%),
      ${variant.theme.heroBackground}
    `,
  };
}

function glassCardStyle(variant: LandingVariant): CSSProperties {
  return {
    background: variant.theme.heroCard,
    borderColor: "rgba(255,255,255,0.14)",
  };
}

export function OfferShowcaseTemplate({ variant }: { variant: LandingVariant }) {
  if (variant.offerShowcase.mode === "diagnostic") {
    return (
      <div className={styles.showcaseShell} style={heroShellStyle(variant)}>
        <div className={`${styles.showcaseGrid} ${styles.diagnosticGrid}`}>
          <div className={styles.glassPanel} style={glassCardStyle(variant)}>
            <div className={styles.kicker}>
              <Stethoscope className="h-4 w-4" />
              {variant.offerShowcase.label}
            </div>
            <h3 className={styles.showcaseTitle}>{variant.offerShowcase.title}</h3>
            <p className={styles.showcaseDescription}>
              {variant.offerShowcase.description}
            </p>
            <div className={styles.subPanel}>
              <p className={styles.stageLabel}>Ambiente de leitura</p>
              <p className={styles.subTitle}>
                {variant.signatureScene.label} para {variant.niche.audience}
              </p>
              <p className={styles.glassCopy}>{variant.niche.design.atmosphere}</p>
            </div>
          </div>

          <div className={styles.checkpointGrid}>
            {variant.offerShowcase.checkpoints.map((item, index) => (
              <article
                key={item}
                className={styles.checkpointCard}
                style={glassCardStyle(variant)}
              >
                <p className={styles.stageLabel}>
                  {variant.offerShowcase.cadence[index] ?? `Fase 0${index + 1}`}
                </p>
                <p className={styles.checkpointText}>{item}</p>
                <p className={styles.checkpointMeta}>
                  {index === 0
                    ? variant.traffic.hook
                    : index === 1
                      ? variant.niche.primaryPain
                      : variant.offer.delivery}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant.offerShowcase.mode === "demo") {
    return (
      <div className={styles.showcaseShell} style={heroShellStyle(variant)}>
        <div className={`${styles.showcaseGrid} ${styles.demoGrid}`}>
          <div className={styles.glassPanel} style={glassCardStyle(variant)}>
            <div className={styles.kicker}>
              <MonitorPlay className="h-4 w-4" />
              {variant.offerShowcase.label}
            </div>
            <h3 className={styles.showcaseTitle}>{variant.offerShowcase.title}</h3>
            <p className={styles.showcaseDescription}>
              {variant.offerShowcase.description}
            </p>
            <div className={styles.tokenRow}>
              {variant.signatureScene.visualWords.map((word) => (
                <span key={word} className={styles.token}>
                  {word}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.checkpointGridSingle}>
            {variant.offerShowcase.checkpoints.map((item, index) => (
              <article
                key={item}
                className={styles.demoRow}
                style={glassCardStyle(variant)}
              >
                <div className={styles.iconPlate}>
                  {index === 0 ? (
                    <BriefcaseBusiness className="h-5 w-5" />
                  ) : index === 1 ? (
                    <Activity className="h-5 w-5" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className={styles.stageLabel}>
                    {variant.offerShowcase.cadence[index] ?? `Frame 0${index + 1}`}
                  </p>
                  <p className={styles.checkpointText}>{item}</p>
                </div>
                <MoveRight className={styles.demoArrow} />
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.showcaseShell} style={heroShellStyle(variant)}>
      <div className={`${styles.showcaseGrid} ${styles.sprintGrid}`}>
        <div className={styles.glassPanel} style={glassCardStyle(variant)}>
          <div className={styles.kicker}>
            <Rocket className="h-4 w-4" />
            {variant.offerShowcase.label}
          </div>
          <h3 className={styles.showcaseTitle}>{variant.offerShowcase.title}</h3>
          <p className={styles.showcaseDescription}>
            {variant.offerShowcase.description}
          </p>

          <div className={styles.sprintList}>
            {variant.offerShowcase.checkpoints.map((item, index) => (
              <div key={item} className={styles.sprintStep}>
                <div className={styles.iconPlate}>
                  <ClipboardPlus className="h-5 w-5" />
                </div>
                <div>
                  <p className={styles.stageLabel}>
                    {variant.offerShowcase.cadence[index] ?? `Marco 0${index + 1}`}
                  </p>
                  <p className={styles.checkpointText}>{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sideStack}>
          <article className={styles.glassPanel} style={glassCardStyle(variant)}>
            <p className={styles.stageLabel}>Janela de entrega</p>
            <p className={styles.sideMetricValue}>{variant.offer.timeline}</p>
            <p className={styles.showcaseDescription}>{variant.offer.delivery}</p>
          </article>
          <article className={styles.glassPanel} style={glassCardStyle(variant)}>
            <p className={styles.stageLabel}>Contexto dominante</p>
            <p className={styles.subTitle}>{variant.traffic.label}</p>
            <p className={styles.showcaseDescription}>
              {variant.traffic.entryMoment}
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}

export function NicheSignatureTemplate({ variant }: { variant: LandingVariant }) {
  return (
    <div className={styles.signatureGrid}>
      <article className={styles.signaturePrimary}>
        <div className={styles.kicker}>
          <Gem className="h-4 w-4" />
          {variant.signatureScene.label}
        </div>
        <h3 className={styles.signatureTitle}>{variant.signatureScene.title}</h3>
        <p className={styles.signatureDescription}>
          {variant.signatureScene.description}
        </p>
        <div className={styles.signatureTokens}>
          {variant.signatureScene.visualWords.map((word) => (
            <span key={word} className={styles.signatureToken}>
              {word}
            </span>
          ))}
        </div>
      </article>

      <article
        className={styles.signatureSecondary}
        style={{
          background: `
            radial-gradient(circle at top right, ${variant.theme.heroGlow}, transparent 34%),
            ${variant.theme.surfaceStrong}
          `,
        }}
      >
        <div className={styles.kicker}>
          <Sparkles className="h-4 w-4" />
          Artefatos visuais
        </div>
        <ul className={styles.artifacts}>
          {variant.signatureScene.proofArtifacts.map((item) => (
            <li key={item} className={styles.artifact}>
              {item}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
