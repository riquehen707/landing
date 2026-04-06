import type { CSSProperties } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CircleGauge,
  HeartHandshake,
  LayoutDashboard,
  MessageCircleMore,
  Sparkles,
} from "lucide-react";

import type { PsychologistsLandingContext } from "./psychologists-landing-content";
import {
  FAQ_ITEMS,
  HERO_HIGHLIGHTS,
  HERO_METRICS,
  HERO_REQUIREMENTS,
  HERO_SIGNALS,
  HERO_STATUS_ROWS,
  OFFER_CARDS,
  PILLAR_CARDS,
  PROCESS_STEPS,
  QUALIFICATION_COLUMNS,
  SECTION_LINKS,
} from "./psychologists-landing-data";
import { PsychologistsDiagnosisTabs } from "./psychologists-diagnosis-tabs";
import styles from "./psychologists-landing.module.scss";

type ContextOnlyProps = Pick<
  PsychologistsLandingContext,
  "whatsappHref" | "whatsappNumber"
>;

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  delay?: number;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

function getRevealStyle(delay = 0): CSSProperties {
  return {
    "--fade-delay": `${delay}s`,
  } as CSSProperties;
}

function SectionIntro({
  eyebrow,
  title,
  description,
  delay = 0.04,
  className,
  titleClassName,
  descriptionClassName,
}: SectionIntroProps) {
  return (
    <div
      className={[styles.fadeUp, className].filter(Boolean).join(" ")}
      style={getRevealStyle(delay)}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={[
          "display-font mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.04] text-ink-950",
          titleClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={["body-copy mt-5", descriptionClassName]
            .filter(Boolean)
            .join(" ")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function LandingHeader({ whatsappHref }: Pick<ContextOnlyProps, "whatsappHref">) {
  return (
    <header className="shell pt-5 md:pt-7">
      <div className={`panel ${styles.fadeUp}`} style={getRevealStyle()}>
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-ink-950 text-cream-50">
              <HeartHandshake className="size-5" />
            </div>

            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ink-900/[0.55]">
                Landing terapêutica
              </p>
              <p className="text-sm font-semibold text-ink-950">
                Conversão com ética, segurança e conforto
              </p>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-ink-950 px-4 py-2 text-sm font-semibold text-cream-50 transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
          >
            Falar no WhatsApp
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

export function LandingHero({
  context,
}: {
  context: PsychologistsLandingContext;
}) {
  return (
    <section className="shell section-space">
      <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className={styles.fadeUp} style={getRevealStyle(0.08)}>
          <span className="eyebrow">
            <BadgeCheck className="size-3.5" />
            Estrutura premium para psicólogas
          </span>

          <h1 className="display-font mt-6 max-w-3xl text-[clamp(3rem,7vw,6rem)] leading-[0.93] text-ink-950">
            Mais pacientes, agenda mais organizada e uma comunicação que não
            trai sua ética.
          </h1>

          <p className="body-copy mt-6 max-w-2xl">
            Esta página foi desenhada para {context.nicheLabel.toLowerCase()}{" "}
            que querem {context.offerLabel.toLowerCase()} com uma operação mais
            previsível e aquisição via {context.trafficLabel.toLowerCase()} sem
            apelo excessivo, ruído operacional ou sensação de exposição
            indevida.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={context.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-clay-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-clay-600"
            >
              Quero estruturar essa jornada
              <ArrowRight className="size-4" />
            </a>

            <a
              href="#diagnostico"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-950/[0.12] bg-white/70 px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-950/20"
            >
              Entender o diagnóstico
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map((item, index) => (
              <div
                key={item}
                className={`panel rounded-[1.35rem] px-4 py-4 ${styles.fadeUp}`}
                style={getRevealStyle(0.16 + index * 0.08)}
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sage-500" />
                  <p className="text-sm font-semibold leading-6 text-ink-950">
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${styles.heroStack} ${styles.fadeUp}`} style={getRevealStyle(0.18)}>
          <div className={`${styles.heroPanel} p-6 md:p-8`}>
            <div className="flex flex-wrap gap-2">
              <span className={styles.heroTag}>{context.nicheLabel}</span>
              <span className={styles.heroTag}>{context.offerLabel}</span>
              <span className={styles.heroTag}>{context.trafficLabel}</span>
            </div>

            <div className="mt-8 grid gap-4">
              <div className={`${styles.heroBoard} rounded-[1.8rem] p-5`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.58]">
                      Centro de leitura
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">
                      Falta de previsibilidade
                    </h2>
                  </div>
                  <CircleGauge className="size-5 text-sage-300" />
                </div>

                <div className="mt-6 space-y-3">
                  {HERO_STATUS_ROWS.map(([label, value]) => (
                    <div key={label} className={styles.statusRow}>
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {HERO_METRICS.map((metric) => {
                  const Icon = metric.icon;

                  return (
                    <div
                      key={metric.title}
                      className={`${styles.metricCard} rounded-[1.5rem] p-5`}
                    >
                      <Icon className="size-5 text-sage-300" />
                      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.56]">
                        {metric.eyebrow}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {metric.title}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className={`${styles.metricCard} rounded-[1.6rem] p-5`}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-white">
                    O que a landing precisa resolver
                  </p>
                  <LayoutDashboard className="size-5 text-white/[0.72]" />
                </div>

                <div className="mt-4 space-y-3">
                  {HERO_REQUIREMENTS.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sage-300" />
                      <p className="text-sm leading-6 text-white/[0.78]">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingAnchorRail() {
  return (
    <section className="shell pb-6 md:pb-10">
      <div
        className={`${styles.anchorRail} panel ${styles.fadeUp}`}
        style={getRevealStyle(0.03)}
      >
        <span className="hidden px-4 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink-900/[0.48] md:inline-flex">
          Navegação da decisão
        </span>
        <nav
          className="flex flex-1 flex-wrap gap-2 px-4 py-3"
          aria-label="Seções da página"
        >
          {SECTION_LINKS.map((item) => (
            <a key={item.href} href={item.href} className={styles.anchorLink}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function LandingSignalBand() {
  return (
    <section className="pb-10 md:pb-14">
      <div className={styles.signalBand}>
        <div className={styles.signalTrack}>
          {[0, 1].map((copyIndex) =>
            HERO_SIGNALS.map((signal) => (
              <span key={`${copyIndex}-${signal}`} className={styles.signalItem}>
                <Sparkles className="size-3.5" />
                {signal}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

export function LandingDiagnosisSection() {
  return (
    <section id="diagnostico" className="shell section-space pt-4 md:pt-6">
      <SectionIntro
        eyebrow="Diagnóstico interativo"
        title="A página precisa responder três camadas ao mesmo tempo: dor, desejo e medo."
        description="Em vez de empilhar promessas, a estrutura trabalha com leituras complementares da decisão. Isso deixa a comunicação mais elegante, mais convincente e muito mais sustentável para sua rotina."
        titleClassName="max-w-4xl text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.01]"
        descriptionClassName="max-w-2xl"
      />

      <div className="mt-10">
        <PsychologistsDiagnosisTabs />
      </div>
    </section>
  );
}

export function LandingPillars() {
  return (
    <section id="pilares" className="shell section-space">
      <div
        className={`panel overflow-hidden px-6 py-8 md:px-9 md:py-10 ${styles.fadeUp}`}
        style={getRevealStyle(0.06)}
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionIntro
            eyebrow="Os três pilares"
            title="Resultado, segurança e conforto precisam aparecer como sistema."
            description="Quando um dos três falta, a comunicação pesa. A landing foi pensada para equilibrar crescimento, responsabilidade e leveza operacional de forma coerente do início ao CTA."
            className="max-w-xl"
            delay={0}
            titleClassName="text-[clamp(2.2rem,4.5vw,3.95rem)] leading-[1.03]"
          />

          <div className="grid gap-5 md:grid-cols-3">
            {PILLAR_CARDS.map((card, index) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className={`${styles.pillarCard} ${styles.fadeUp} rounded-[1.7rem] border border-ink-950/[0.08] bg-cream-50 p-5`}
                  style={getRevealStyle(0.14 + index * 0.08)}
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-clay-500/10 text-clay-600">
                    <Icon className="size-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink-900/[0.48]">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-ink-950">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-ink-900/[0.72]">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingProcess() {
  return (
    <section id="fluxo" className="shell pb-8 md:pb-14">
      <SectionIntro
        eyebrow="Fluxo da jornada"
        title="Uma implementação que melhora aquisição, decisão e rotina."
        titleClassName="max-w-4xl"
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PROCESS_STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              key={step.title}
              className={`${styles.processCard} ${styles.fadeUp} panel p-6`}
              style={getRevealStyle(0.1 + index * 0.08)}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-clay-600">
                  {step.eyebrow}
                </span>
                <Icon className="size-5 text-ink-900/[0.56]" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-ink-950">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-ink-900/[0.72]">
                {step.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function LandingQualification() {
  return (
    <section className="shell section-space pt-4 md:pt-6">
      <SectionIntro
        eyebrow="Qualificação"
        title="A oferta fica mais forte quando também define para quem ela não é."
        titleClassName="max-w-4xl"
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {QUALIFICATION_COLUMNS.map((column, index) => {
          const Icon = column.icon;

          return (
            <article
              key={column.title}
              className={`${styles.qualificationCard} ${styles.fadeUp} panel p-6 md:p-7`}
              style={getRevealStyle(0.1 + index * 0.08)}
            >
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-sage-500/10 text-sage-500">
                  <Icon className="size-5" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-900/[0.48]">
                  {column.eyebrow}
                </p>
              </div>

              <h3 className="mt-5 text-2xl font-semibold leading-[1.15] text-ink-950">
                {column.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-ink-900/[0.72]">
                {column.description}
              </p>

              <div className="mt-6 space-y-3">
                {column.items.map((item) => (
                  <div key={item} className={styles.diagnosisListItem}>
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sage-500" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function LandingOffers({ whatsappHref }: Pick<ContextOnlyProps, "whatsappHref">) {
  return (
    <section id="ofertas" className="shell section-space">
      <SectionIntro
        eyebrow="Arquitetura da oferta"
        title="Frentes prontas para você transformar em proposta comercial."
        description="Como você ainda vai expor suas ofertas, a estrutura abaixo já separa os ângulos estratégicos com mais valor percebido: aquisição, posicionamento e organização da agenda."
        titleClassName="max-w-4xl"
        descriptionClassName="max-w-2xl"
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {OFFER_CARDS.map((offer, index) => {
          const Icon = offer.icon;

          return (
            <article
              key={offer.title}
              className={`${styles.offerCard} ${styles.fadeUp} panel flex h-full flex-col p-6`}
              style={getRevealStyle(0.1 + index * 0.08)}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay-600">
                    {offer.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-ink-950">
                    {offer.title}
                  </h3>
                </div>

                <div className="flex size-12 items-center justify-center rounded-2xl bg-clay-500/10 text-clay-600">
                  <Icon className="size-5" />
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-ink-900/[0.72]">
                {offer.description}
              </p>

              <div className={`${styles.offerFit} mt-6`}>
                <p>{offer.fit}</p>
              </div>

              <div className="mt-6 space-y-3">
                {offer.points.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 size-4 shrink-0 text-sage-500" />
                    <p className="text-sm leading-6 text-ink-900/[0.72]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink-950"
                >
                  Personalizar essa frente
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function LandingFaq() {
  return (
    <section className="shell pb-10 md:pb-16">
      <div
        className={`panel px-6 py-8 md:px-9 md:py-10 ${styles.fadeUp}`}
        style={getRevealStyle(0.06)}
      >
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <SectionIntro
            eyebrow="FAQ estratégico"
            title="Objeções comuns antes de clicar no WhatsApp."
            description="A melhor conversão não nasce só de design bonito. Ela acontece quando a página reduz insegurança, esclarece a proposta e faz a próxima ação parecer natural."
            className="max-w-xl"
            delay={0}
            titleClassName="text-[clamp(2.1rem,4.4vw,3.7rem)] leading-[1.06]"
          />

          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  <span>{item.question}</span>
                  <span className={styles.faqMarker}>+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingFinalCta({
  whatsappHref,
  whatsappNumber,
}: ContextOnlyProps) {
  return (
    <section id="whatsapp" className="shell pb-24 md:pb-16">
      <div
        className={`${styles.ctaPanel} ${styles.fadeUp}`}
        style={getRevealStyle(0.08)}
      >
        <div className="max-w-3xl">
          <span className="eyebrow border-white/[0.14] bg-white/10 text-white/[0.78]">
            CTA final
          </span>
          <h2 className="display-font mt-6 text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.97] text-white">
            Você não precisa escolher entre agenda vazia e uma comunicação que
            te deixa desconfortável.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/[0.76] md:text-lg">
            Dá para crescer com previsibilidade, proteger sua ética e fazer o
            WhatsApp trabalhar a favor da sua rotina. A próxima conversa já
            pode começar com mais clareza.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-300 hover:-translate-y-0.5"
          >
            Chamar no WhatsApp agora
            <MessageCircleMore className="size-4" />
          </a>

          <div className="rounded-full border border-white/[0.12] bg-white/[0.08] px-5 py-3 text-sm font-medium text-white/[0.76]">
            Número direto: {whatsappNumber}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingMobileCta({
  whatsappHref,
}: Pick<ContextOnlyProps, "whatsappHref">) {
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 md:hidden">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between gap-3 rounded-full border border-white/70 bg-white/[0.92] px-5 py-3 shadow-[0_22px_40px_-24px_rgba(20,35,33,0.45)] backdrop-blur-xl"
      >
        <div>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-900/[0.52]">
            WhatsApp
          </p>
          <p className="text-sm font-semibold text-ink-950">
            Quero organizar minha agenda
          </p>
        </div>
        <ArrowRight className="size-5 text-clay-600" />
      </a>
    </div>
  );
}
