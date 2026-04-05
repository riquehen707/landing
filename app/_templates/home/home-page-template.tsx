import Link from "next/link";
import {
  Blocks,
  Compass,
  Flag,
  Layers3,
  Radar,
  ScanSearch,
  Sparkles,
  Split,
  Target,
  TestTubeDiagonal,
  Workflow,
} from "lucide-react";

import { Pill, SectionHeader } from "@/app/_components/base/base-ui";
import {
  ExperimentCard,
  MetricTile,
  ModuleCard,
  SignalPanel,
  VariantCard,
} from "@/app/_components/cards/cards";
import { ProofList } from "@/app/_components/lists/lists";
import { Reveal } from "@/app/_components/reveal";
import type { LandingVariant } from "@/app/_lib/landing-data";

import styles from "./home-page-template.module.scss";

type HomePageTemplateProps = {
  featuredVariants: LandingVariant[];
  niches: Array<{ label: string; primaryGoal: string; primaryPain: string }>;
  offers: Array<{ label: string; format: string; promise: string }>;
  trafficContexts: Array<{ label: string; entryMoment: string; hook: string }>;
  totalVariantCount: number;
};

export function HomePageTemplate({
  featuredVariants,
  niches,
  offers,
  trafficContexts,
  totalVariantCount,
}: HomePageTemplateProps) {
  return (
    <main className={styles.page}>
      <section className={styles.sectionCompact}>
        <Reveal className={styles.heroSurface}>
          <div className="flex flex-wrap gap-2">
            <Pill>Sistema modular</Pill>
            <Pill>Nicho x oferta x tráfego</Pill>
            <Pill>Hipóteses comparáveis</Pill>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.heroEyebrow}>Arquitetura de conversão</p>
              <h1 className={styles.heroTitle}>
                Landing pages específicas para a intenção de cada clique.
              </h1>
              <p className={styles.heroDescription}>
                Um sistema de páginas modulares em que cada rota combina um
                nicho, uma oferta e um contexto de tráfego. A página deixa de
                ser genérica, o teste fica mais limpo e a leitura de conversão
                volta a fazer sentido.
              </p>

              <div className={styles.ctaGroup}>
                <a href="#variantes" className={styles.solidButton}>
                  Ver variações
                </a>
                <a href="#sistema" className={styles.outlineButton}>
                  Entender a lógica
                </a>
              </div>
            </div>

            <div className={styles.metricsStack}>
              <Reveal delay={0.08}>
                <MetricTile
                  value={String(totalVariantCount)}
                  label="combinações estáticas prontas para testar"
                  icon={<Layers3 className="h-5 w-5" />}
                />
              </Reveal>
              <Reveal delay={0.14}>
                <MetricTile
                  value="3 camadas"
                  label="nicho, oferta e tráfego decidem a estrutura"
                  icon={<Blocks className="h-5 w-5" />}
                />
              </Reveal>
              <Reveal delay={0.2}>
                <MetricTile
                  value="1 hipótese"
                  label="por landing page, sem misturar contextos"
                  icon={<Target className="h-5 w-5" />}
                />
              </Reveal>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={styles.sectionCompact}>
        <div className={styles.signalGrid}>
          <Reveal delay={0.04}>
            <SignalPanel
              eyebrow="Camada 01"
              title="Nicho"
              icon={<Compass className="h-5 w-5" />}
              items={niches.map(
                (item) => `${item.label}: ${item.primaryGoal} com foco em ${item.primaryPain}.`
              )}
              footer={`${niches.length} nichos de origem`}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SignalPanel
              eyebrow="Camada 02"
              title="Oferta"
              icon={<Sparkles className="h-5 w-5" />}
              items={offers.map(
                (item) => `${item.label}: ${item.format} para entregar ${item.promise}.`
              )}
              footer={`${offers.length} ofertas reutilizáveis`}
            />
          </Reveal>
          <Reveal delay={0.16}>
            <SignalPanel
              eyebrow="Camada 03"
              title="Tráfego"
              icon={<Radar className="h-5 w-5" />}
              items={trafficContexts.map(
                (item) => `${item.label}: ${item.entryMoment} e copy guiada por ${item.hook}.`
              )}
              footer={`${trafficContexts.length} contextos de entrada`}
            />
          </Reveal>
        </div>
      </section>

      <section id="sistema" className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Lógica do sistema"
            title="Cada landing nasce de uma combinação específica, não de um template único."
            description="A oferta continua reconhecível, mas a forma como ela é apresentada muda conforme o estágio mental do visitante. Isso permite testar promessa, prova e CTA sem contaminar a hipótese."
          />
        </Reveal>

        <div className={styles.stepsGrid}>
          <Reveal delay={0.04}>
            <ExperimentCard
              step="01"
              title="Escolher o recorte"
              description="Selecionar um nicho, uma oferta e uma origem de tráfego. O resultado é uma rota com expectativa de conversão clara e comparável."
              icon={<Flag className="h-5 w-5" />}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ExperimentCard
              step="02"
              title="Trocar os blocos certos"
              description="Headline, prova, CTA e ordem de narrativa mudam com base no clique. A promessa da oferta e o tracking permanecem consistentes."
              icon={<Split className="h-5 w-5" />}
            />
          </Reveal>
          <Reveal delay={0.16}>
            <ExperimentCard
              step="03"
              title="Ler teste sem ruído"
              description="Como cada página carrega uma hipótese única, fica mais fácil saber se o ganho veio do contexto, da oferta ou da execução criativa."
              icon={<TestTubeDiagonal className="h-5 w-5" />}
            />
          </Reveal>
        </div>
      </section>

      <section id="variantes" className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Variações em destaque"
            title="Algumas combinações prontas para abrir e comparar."
            description="A vitrine abaixo mostra exemplos de como o mesmo sistema se adapta a contextos diferentes sem perder consistência de oferta."
          />
        </Reveal>

        <div className={styles.variantsGrid}>
          {featuredVariants.map((variant, index) => (
            <Reveal key={variant.route} delay={0.04 * index}>
              <VariantCard variant={variant} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <Reveal>
          <SectionHeader
            eyebrow="Arquitetura"
            title="O sistema fixa a espinha dorsal e muda os blocos de impacto."
            description="Isso evita o problema clássico de ter uma página única tentando servir busca quente, remarketing e social frio ao mesmo tempo."
          />
        </Reveal>

        <div className={styles.architectureGrid}>
          <Reveal delay={0.04}>
            <ProofList
              title="O que permanece consistente"
              icon={<Workflow className="h-5 w-5" />}
              items={[
                "A oferta continua com a mesma promessa principal.",
                "A medição de conversão pode ser comparada entre rotas.",
                "A estrutura de captura mantém um próximo passo claro.",
              ]}
            />
          </Reveal>

          <div className={styles.moduleStack}>
            <Reveal delay={0.08}>
              <ModuleCard
                eyebrow="Mensagem"
                title="Headline e subheadline"
                description="Trocam para refletir intenção declarada, consideração ou descoberta, sem reescrever a proposta inteira."
                icon={<ScanSearch className="h-5 w-5" />}
              />
            </Reveal>
            <Reveal delay={0.14}>
              <ModuleCard
                eyebrow="Prova"
                title="Ordem e formato de credibilidade"
                description="Cada contexto prioriza prova diferente: caso, processo, bastidor, recorte local ou comparação objetiva."
                icon={<Radar className="h-5 w-5" />}
              />
            </Reveal>
            <Reveal delay={0.2}>
              <ModuleCard
                eyebrow="Convite"
                title="CTA e fricção"
                description="A ação final ajusta tom, profundidade e expectativa de retorno para combinar com o estado mental do clique."
                icon={<Target className="h-5 w-5" />}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <Reveal>
          <div className={styles.bannerSurface}>
            <div className={styles.bannerGrid}>
              <div className={styles.bannerCopy}>
                <p className={styles.bannerEyebrow}>Próximo passo</p>
                <h2 className={styles.bannerTitle}>
                  Abra uma variação real e use a rota como base para teste,
                  copy e tracking.
                </h2>
                <p className={styles.bannerDescription}>
                  A estrutura já está pronta para evoluir com analytics,
                  formulário e geração automatizada de páginas específicas por
                  campanha.
                </p>
              </div>

              <Link
                href={featuredVariants[0]?.route ?? "/"}
                className={styles.solidButton}
              >
                Abrir primeira variação
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
