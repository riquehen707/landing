import type { CSSProperties } from "react";
import {
  BadgeCheck,
  Bot,
  LayoutTemplate,
  Milestone,
  MoveRight,
  Route,
  ShieldCheck,
  Target,
  TestTubeDiagonal,
  Waypoints,
} from "lucide-react";

import { InlineLink, Pill, SectionHeader } from "@/app/_components/base/base-ui";
import {
  ExperimentCard,
  MetricTile,
  ModuleCard,
  VariantCard,
} from "@/app/_components/cards/cards";
import { FaqList, ProofList } from "@/app/_components/lists/lists";
import { Reveal } from "@/app/_components/reveal";
import type { LandingVariant } from "@/app/_lib/landing-data";
import {
  NicheSignatureTemplate,
  OfferShowcaseTemplate,
} from "@/app/_templates/landing/landing-variant-art";

import styles from "./landing-variant-template.module.scss";

const flowIcons = [
  <Route key="route" className="h-5 w-5" />,
  <Target key="target" className="h-5 w-5" />,
  <ShieldCheck key="shield" className="h-5 w-5" />,
  <MoveRight key="move" className="h-5 w-5" />,
];

const experimentIcons = [
  <LayoutTemplate key="layout" className="h-5 w-5" />,
  <BadgeCheck key="badge" className="h-5 w-5" />,
  <TestTubeDiagonal key="tube" className="h-5 w-5" />,
];

function getThemeStyle(variant: LandingVariant): CSSProperties {
  return {
    "--background": variant.theme.background,
    "--foreground": variant.theme.foreground,
    "--surface": variant.theme.surface,
    "--surface-strong": variant.theme.surfaceStrong,
    "--border": variant.theme.border,
    "--border-strong": variant.theme.borderStrong,
    "--muted": variant.theme.muted,
    "--accent": variant.theme.accent,
    "--accent-strong": variant.theme.accentStrong,
    "--moss": variant.theme.moss,
  } as CSSProperties;
}

function getMessageGridSpan(variant: LandingVariant, index: number) {
  if (variant.offerShowcase.mode === "demo" && index === 0) {
    return styles.spanTwo;
  }

  if (variant.offerShowcase.mode === "sprint" && index === 2) {
    return styles.spanTwo;
  }

  return undefined;
}

export function LandingVariantTemplate({
  variant,
  relatedVariants,
}: {
  variant: LandingVariant;
  relatedVariants: LandingVariant[];
}) {
  return (
    <main className={styles.page} style={getThemeStyle(variant)}>
      <section className={styles.sectionCompact}>
        <InlineLink href="/">Voltar ao sistema</InlineLink>

        <Reveal className={styles.heroSurface} delay={0.04} y={18}>
          <div
            className={styles.heroInner}
            style={{
              background: `
                radial-gradient(circle at top left, ${variant.theme.heroGlow}, transparent 30%),
                ${variant.theme.surfaceStrong}
              `,
            }}
          >
            <div className="flex flex-wrap gap-2">
              <Pill>{variant.niche.label}</Pill>
              <Pill>{variant.offer.label}</Pill>
              <Pill>{variant.traffic.label}</Pill>
            </div>

            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.heroEyebrow}>{variant.eyebrow}</p>
                <h1 className={styles.heroTitle}>{variant.title}</h1>
                <p className={styles.heroDescription}>{variant.description}</p>

                <div className={styles.ctaGroup}>
                  <a href="#mensagem" className={styles.solidButton}>
                    Ver a estrutura visual
                  </a>
                  <a href="#experimentos" className={styles.outlineButton}>
                    Abrir backlog de testes
                  </a>
                </div>
              </div>

              <div className={styles.heroMetrics}>
                {variant.metrics.map((metric, index) => (
                  <Reveal key={metric.label} delay={0.08 + index * 0.05}>
                    <MetricTile
                      value={metric.value}
                      label={metric.label}
                      icon={
                        index === 0 ? (
                          <Target className="h-5 w-5" />
                        ) : index === 1 ? (
                          <Milestone className="h-5 w-5" />
                        ) : (
                          <Waypoints className="h-5 w-5" />
                        )
                      }
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            <OfferShowcaseTemplate variant={variant} />
          </div>
        </Reveal>
      </section>

      <section className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Direção de arte"
            title="O nicho define a atmosfera; a oferta define a composição."
            description={`Para ${variant.niche.label.toLowerCase()}, a página foi empurrada para ${variant.niche.design.atmosphere}. Ao mesmo tempo, ${variant.offer.label.toLowerCase()} exige uma estrutura que faça a oferta parecer ${variant.offerShowcase.label.toLowerCase()}.`}
          />
        </Reveal>

        <Reveal delay={0.06}>
          <NicheSignatureTemplate variant={variant} />
        </Reveal>
      </section>

      <section id="mensagem" className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Estrutura visual"
            title="A copy e o layout foram reorganizados para esta combinação."
            description="Os mesmos blocos de prova, contexto e CTA continuam existindo, mas a hierarquia agora acompanha o nicho e o tipo de oferta em vez de repetir um template neutro."
          />
        </Reveal>

        <div className={styles.messageGrid}>
          {variant.messageBlocks.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.04 + index * 0.06}
              className={getMessageGridSpan(variant, index)}
            >
              <ModuleCard
                eyebrow={item.eyebrow}
                title={item.title}
                description={item.description}
                icon={
                  index === 0 ? (
                    <LayoutTemplate className="h-5 w-5" />
                  ) : index === 1 ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <MoveRight className="h-5 w-5" />
                  )
                }
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Fluxo de conversão"
            title="A hipótese continua única, mas o ritmo visual muda."
            description="Cada etapa abaixo foi mantida, porém o enquadramento estético e o peso de cada bloco acompanham a promessa da oferta e a expectativa do nicho."
          />
        </Reveal>

        <div className={styles.flowGrid}>
          {variant.flowSteps.map((item, index) => (
            <Reveal key={item.step} delay={0.04 + index * 0.05}>
              <ExperimentCard
                step={item.step}
                title={item.title}
                description={item.description}
                icon={flowIcons[index]}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.proofGrid}>
          <Reveal delay={0.04}>
            <ProofList
              title="O que esta landing precisa resolver"
              items={variant.proofPoints}
              icon={<ShieldCheck className="h-5 w-5" />}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ProofList
              title="O pacote comercial dessa oferta"
              items={variant.offer.deliverables}
              icon={<BadgeCheck className="h-5 w-5" />}
            />
          </Reveal>
        </div>
      </section>

      <section id="experimentos" className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Backlog"
            title="Os próximos testes agora podem ser lidos junto com o design."
            description="Como a atmosfera e a composição já foram dedicadas ao nicho e à oferta, o backlog pode atacar headline, prova e CTA sem brigar com uma direção de arte genérica."
          />
        </Reveal>

        <div className={styles.experimentGrid}>
          {variant.experiments.map((item, index) => (
            <Reveal key={item.title} delay={0.04 + index * 0.06}>
              <ExperimentCard
                step={`T0${index + 1}`}
                title={item.title}
                description={item.description}
                icon={experimentIcons[index]}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.bottomGrid}>
          <div className={styles.faqColumn}>
            <Reveal>
              <SectionHeader
                eyebrow="FAQ"
                title="Decisões de modelagem"
                description="A página passou a carregar sinais visuais do nicho e da oferta. Isso torna a experiência mais específica sem perder a comparabilidade do sistema."
              />
            </Reveal>
            <Reveal delay={0.06}>
              <FaqList items={variant.faq} />
            </Reveal>
          </div>

          <div className={styles.relatedColumn}>
            <Reveal>
              <SectionHeader
                eyebrow="Próximas rotas"
                title="Outras variações para comparar."
                description="As rotas abaixo continuam úteis para leitura de teste, mas agora esta página já carrega uma identidade mais alinhada ao nicho e à oferta."
              />
            </Reveal>

            <div className={styles.relatedGrid}>
              {relatedVariants.map((item, index) => (
                <Reveal key={item.route} delay={0.04 + index * 0.06}>
                  <VariantCard variant={item} ctaLabel="Comparar variação" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <Reveal>
          <div
            className={styles.footerSurface}
            style={{
              background: `
                radial-gradient(circle at top right, ${variant.theme.heroGlow}, transparent 36%),
                ${variant.theme.surfaceStrong}
              `,
            }}
          >
            <div className={styles.footerGrid}>
              <div className={styles.footerCopy}>
                <p className={styles.footerEyebrow}>Próxima iteração</p>
                <h2 className={styles.footerTitle}>
                  Esta rota já nasceu com identidade visual suficiente para virar
                  campanha dedicada.
                </h2>
                <p className={styles.footerDescription}>
                  O próximo passo natural é conectar tracking, captura e assets
                  de mídia mantendo este mesmo recorte de nicho e oferta.
                </p>
              </div>

              <div className={styles.statusPill}>
                <Bot className={styles.statusIcon} />
                Página pronta para expansão
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
