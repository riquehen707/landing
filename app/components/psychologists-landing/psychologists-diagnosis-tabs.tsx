"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import {
  DIAGNOSIS_LENSES,
  type DiagnosisLensId,
} from "./psychologists-landing-data";
import styles from "./psychologists-landing.module.scss";

export function PsychologistsDiagnosisTabs() {
  const [activeLensId, setActiveLensId] = useState<DiagnosisLensId>("dor");
  const activeLens =
    DIAGNOSIS_LENSES.find((lens) => lens.id === activeLensId) ??
    DIAGNOSIS_LENSES[0];
  const ActiveLensIcon = activeLens.icon;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
      <aside className={`${styles.diagnosisSummary} panel p-6 md:p-7`}>
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-sage-500/12 text-sage-500">
            <ActiveLensIcon className="size-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-900/[0.48]">
              Leitura ativa
            </p>
            <p className="text-base font-semibold text-ink-950">
              {activeLens.eyebrow}
            </p>
          </div>
        </div>

        <h3 className="mt-6 text-[clamp(1.7rem,3vw,2.35rem)] font-semibold leading-[1.08] text-ink-950">
          {activeLens.title}
        </h3>
        <p className="mt-4 text-base leading-8 text-ink-900/[0.72]">
          {activeLens.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {activeLens.signals.slice(0, 2).map((item) => (
            <span key={item} className={styles.summaryChip}>
              {item}
            </span>
          ))}
        </div>

        <div className={`${styles.summaryNote} mt-8`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay-600">
            Conclusão estratégica
          </p>
          <p className="mt-3 text-sm leading-7 text-ink-900/[0.72]">
            {activeLens.closing}
          </p>
        </div>
      </aside>

      <div className={`${styles.diagnosisPanel} panel p-5 md:p-6`}>
        <div
          className={styles.diagnosisTabs}
          role="tablist"
          aria-label="Leituras do diagnóstico"
        >
          {DIAGNOSIS_LENSES.map((lens) => {
            const Icon = lens.icon;
            const isActive = lens.id === activeLensId;

            return (
              <button
                key={lens.id}
                type="button"
                className={styles.diagnosisTab}
                data-active={isActive}
                role="tab"
                aria-selected={isActive}
                aria-controls={`diagnosis-panel-${lens.id}`}
                id={`diagnosis-tab-${lens.id}`}
                onClick={() => setActiveLensId(lens.id)}
              >
                <span className={styles.activeTab} aria-hidden={!isActive} />
                <Icon className="relative z-[1] size-4" />
                <span className="relative z-[1]">{lens.eyebrow}</span>
              </button>
            );
          })}
        </div>

        <div
          key={activeLens.id}
          className={styles.diagnosisStage}
          role="tabpanel"
          id={`diagnosis-panel-${activeLens.id}`}
          aria-labelledby={`diagnosis-tab-${activeLens.id}`}
        >
          <div className={styles.diagnosisStageHeader}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-900/[0.48]">
                O que está em jogo
              </p>
              <h3>{activeLens.title}</h3>
            </div>

            <div className="flex size-12 items-center justify-center rounded-2xl bg-clay-500/10 text-clay-600">
              <ActiveLensIcon className="size-5" />
            </div>
          </div>

          <div className={styles.diagnosisColumns}>
            <div className={styles.diagnosisCard}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay-600">
                Sinais de que isso está acontecendo
              </p>
              <div className="mt-5 space-y-3">
                {activeLens.signals.map((item) => (
                  <div key={item} className={styles.diagnosisListItem}>
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sage-500" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.diagnosisCard}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay-600">
                Como a landing responde
              </p>
              <div className="mt-5 space-y-3">
                {activeLens.response.map((item) => (
                  <div key={item} className={styles.diagnosisListItem}>
                    <ArrowRight className="mt-0.5 size-4 shrink-0 text-clay-600" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.diagnosisFooter}>
            <p>{activeLens.closing}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
