"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  CircleGauge,
  HeartHandshake,
  LayoutDashboard,
  MessageCircleMore,
  ShieldCheck,
  Sparkles,
  Target,
  TimerReset,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import type { PsychologistsLandingContext } from "./psychologists-landing-content";
import styles from "./psychologists-landing.module.scss";

type PsychologistsLandingProps = {
  context: PsychologistsLandingContext;
};

type CardItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  eyebrow?: string;
};

type OfferItem = CardItem & {
  points: string[];
};

const DIAGNOSIS_CARDS: CardItem[] = [
  {
    icon: CircleGauge,
    eyebrow: "Dor",
    title: "Falta de previsibilidade",
    description:
      "A agenda oscila porque a aquisição depende de esforço solto, sem leitura contínua de mensagem, canal e intenção de agendamento.",
  },
  {
    icon: TrendingUp,
    eyebrow: "Desejo",
    title: "Mais pacientes ideais",
    description:
      "O crescimento fica mais saudável quando a comunicação atrai quem valoriza o atendimento e chega pronta para avançar na conversa.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Medo",
    title: "Ética e exposição",
    description:
      "A presença digital precisa proteger sua autoridade, evitar promessas inadequadas e manter a clínica confortável para você sustentar.",
  },
];

const PILLAR_CARDS: CardItem[] = [
  {
    icon: Target,
    eyebrow: "Resultado",
    title: "Aquisição com direção clara",
    description:
      "Mensagem, oferta e tráfego trabalham juntos para reduzir desperdício e aumentar a entrada de pacientes com mais constância.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Segurança",
    title: "Posicionamento que preserva sua ética",
    description:
      "A copy informa, acolhe e conduz a decisão sem apelo exagerado, sem promessas indevidas e sem exposição desnecessária.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Conforto",
    title: "Agenda organizada para respirar",
    description:
      "A estrutura de contato e triagem diminui ruído, melhora o encaixe e evita a sensação de estar sempre apagando incêndio.",
  },
];

const PROCESS_STEPS: CardItem[] = [
  {
    icon: BrainCircuit,
    eyebrow: "01",
    title: "Diagnóstico de previsibilidade",
    description:
      "Lemos a dor real da clínica, onde a jornada quebra e quais sinais impedem a agenda de ganhar estabilidade.",
  },
  {
    icon: Sparkles,
    eyebrow: "02",
    title: "Mensagem e oferta com clareza",
    description:
      "Organizamos promessa, diferenciais e CTA para o WhatsApp de forma profissional, direta e alinhada ao seu contexto clínico.",
  },
  {
    icon: LayoutDashboard,
    eyebrow: "03",
    title: "Página desenhada para decisão",
    description:
      "A landing conduz a leitura com fluidez, reduz objeções sobre ética e mostra um caminho seguro para a pessoa conversar com você.",
  },
  {
    icon: TimerReset,
    eyebrow: "04",
    title: "Rotina mais leve e acompanhável",
    description:
      "Com menos improviso, sua agenda e seu canal passam a responder melhor, sem exigir exposição excessiva para funcionar.",
  },
];

const OFFER_CARDS: OfferItem[] = [
  {
    icon: TrendingUp,
    eyebrow: "Frente 01",
    title: "Aquisição previsível",
    description:
      "Ideal para estruturar uma entrada constante de conversas com pacientes certas, sem depender só de tentativa e erro.",
    points: [
      "Direção do tráfego e da mensagem",
      "Promessa com foco em decisão",
      "CTA claro e fácil de responder",
    ],
  },
  {
    icon: ShieldCheck,
    eyebrow: "Frente 02",
    title: "Posicionamento ético",
    description:
      "Para psicólogas que querem crescer sem comprometer a própria imagem ou se sentir desconfortáveis com a comunicação.",
    points: [
      "Copy acolhedora e responsável",
      "Objeções tratadas sem exagero",
      "Autoridade sem exposição gratuita",
    ],
  },
  {
    icon: CalendarDays,
    eyebrow: "Frente 03",
    title: "Agenda organizada",
    description:
      "Apoia uma rotina mais leve, com triagem melhor e menos ruído no caminho entre interesse, conversa e agendamento.",
    points: [
      "Fluxo de contato mais enxuto",
      "Menos desencontro no WhatsApp",
      "Mais conforto para sustentar a operação",
    ],
  },
];

const FAQ_ITEMS = [
  {
    question: "Essa abordagem não deixa a comunicação agressiva para o contexto clínico?",
    answer:
      "Não. A proposta é aumentar clareza e previsibilidade, não transformar sua comunicação em algo apelativo. A estrutura foi pensada para acolher, orientar e convidar ao próximo passo com responsabilidade.",
  },
  {
    question: "Como a landing ajuda a trazer mais pacientes sem prometer demais?",
    answer:
      "Ela organiza a narrativa em torno da dor, do desejo e das barreiras reais da decisão. Isso melhora a qualidade do contato e reduz ruído, sem precisar recorrer a promessas incompatíveis com a prática clínica.",
  },
  {
    question: "Funciona mesmo se hoje minha agenda estiver muito irregular?",
    answer:
      "Esse é exatamente o ponto. A página foi desenhada para transformar falta de previsibilidade em leitura clara de mensagem, canal e CTA, criando uma base melhor para estabilizar a demanda.",
  },
  {
    question: "Por que o CTA vai direto para o WhatsApp?",
    answer:
      "Porque ele encurta a distância entre interesse e conversa, algo decisivo quando a profissional quer crescer com conforto e sem montar uma jornada complexa demais.",
  },
];

function getRevealProps(reducedMotion: boolean, delay = 0) {
  return {
    initial: { opacity: 0, y: reducedMotion ? 0 : 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reducedMotion ? 0.01 : 0.72,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };
}

export function PsychologistsLanding({
  context,
}: PsychologistsLandingProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const hoverLift = reducedMotion ? undefined : { y: -6 };

  return (
    <main className={styles.page}>
      <div className={styles.mesh} aria-hidden="true" />

      <header className="shell pt-5 md:pt-7">
        <motion.div
          className="panel flex items-center justify-between gap-4 px-4 py-3 md:px-6"
          {...getRevealProps(reducedMotion)}
        >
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
            href={context.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-ink-950 px-4 py-2 text-sm font-semibold text-cream-50 transition-transform duration-300 hover:-translate-y-0.5 md:inline-flex"
          >
            Falar no WhatsApp
            <ArrowRight className="size-4" />
          </a>
        </motion.div>
      </header>

      <section className="shell section-space">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div {...getRevealProps(reducedMotion, 0.08)}>
            <span className="eyebrow">
              <BadgeCheck className="size-3.5" />
              Psicólogas com crescimento previsível
            </span>

            <h1 className="display-font mt-6 max-w-3xl text-[clamp(3rem,7vw,5.8rem)] leading-[0.95] text-ink-950">
              Mais pacientes com uma agenda organizada e uma presença ética que
              transmite confiança.
            </h1>

            <p className="body-copy mt-6 max-w-2xl">
              Esta landing foi desenhada para{" "}
              {context.nicheLabel.toLowerCase()} que querem{" "}
              {context.offerLabel.toLowerCase()} sem cair em comunicação
              apelativa, exposição desconfortável ou uma rotina que vira caos
              no WhatsApp.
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
                href="#ofertas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-950/[0.12] bg-white/70 px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-950/20"
              >
                Ver frentes da oferta
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                "Resultado que não depende de sorte",
                "Segurança para crescer sem ruído",
                "Conforto para sustentar a agenda",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  className="panel rounded-[1.35rem] px-4 py-4"
                  {...getRevealProps(reducedMotion, 0.16 + index * 0.08)}
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sage-500" />
                    <p className="text-sm font-semibold leading-6 text-ink-950">
                      {item}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.heroStack}
            {...getRevealProps(reducedMotion, 0.18)}
          >
            <div className={`${styles.heroPanel} p-6 md:p-8`}>
              <div className="flex flex-wrap gap-2">
                <span className={styles.heroTag}>{context.nicheLabel}</span>
                <span className={styles.heroTag}>{context.offerLabel}</span>
                <span className={styles.heroTag}>{context.trafficLabel}</span>
              </div>

              <div className="mt-8 space-y-4">
                <motion.div
                  className={`${styles.metricCard} rounded-[1.6rem] p-5`}
                  animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{
                    duration: 7.5,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/[0.62]">
                    Diagnóstico central
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">
                    Falta de previsibilidade
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-white/[0.74]">
                    Sem consistência na entrada de novas conversas, a agenda
                    oscila e toda semana parece começar do zero.
                  </p>
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <motion.div
                    className={`${styles.metricCard} rounded-[1.5rem] p-5`}
                    whileHover={hoverLift}
                  >
                    <TrendingUp className="size-5 text-sage-300" />
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.56]">
                      Desejo
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Mais pacientes com melhor encaixe
                    </p>
                  </motion.div>

                  <motion.div
                    className={`${styles.metricCard} rounded-[1.5rem] p-5`}
                    whileHover={hoverLift}
                  >
                    <ShieldCheck className="size-5 text-sage-300" />
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/[0.56]">
                      Medo
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Exposição e ética fora do controle
                    </p>
                  </motion.div>
                </div>

                <div className={`${styles.metricCard} rounded-[1.6rem] p-5`}>
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold text-white">
                      O que precisa ficar evidente na decisão
                    </p>
                    <LayoutDashboard className="size-5 text-white/[0.72]" />
                  </div>

                  <div className="mt-4 space-y-3">
                    {[
                      "Você pode crescer sem parecer agressiva.",
                      "Sua agenda pode ganhar estabilidade com leitura correta.",
                      "O WhatsApp pode ser um canal leve, não um gargalo.",
                    ].map((point) => (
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
          </motion.div>
        </div>
      </section>

      <section id="diagnostico" className="shell pb-6 md:pb-10">
        <motion.div
          className="max-w-3xl"
          {...getRevealProps(reducedMotion, 0.04)}
        >
          <span className="eyebrow">Inteligência aplicada à dor real</span>
          <h2 className="display-font mt-5 text-[clamp(2.4rem,5vw,4.3rem)] leading-[1.02] text-ink-950">
            A decisão melhora quando a página deixa claro o que trava, o que
            você deseja e o que precisa ser protegido.
          </h2>
          <p className="body-copy mt-5 max-w-2xl">
            A camada estratégica desta landing usa três leituras fundamentais:
            falta de previsibilidade, desejo por mais pacientes e medo de
            ferir a própria ética ou se expor mais do que deveria.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {DIAGNOSIS_CARDS.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                className={`${styles.insightCard} panel p-6`}
                whileHover={hoverLift}
                {...getRevealProps(reducedMotion, 0.1 + index * 0.08)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-900/[0.48]">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-ink-950">
                      {card.title}
                    </h3>
                  </div>

                  <div className="flex size-11 items-center justify-center rounded-2xl bg-sage-500/10 text-sage-500">
                    <Icon className="size-5" />
                  </div>
                </div>

                <p className="mt-5 text-base leading-7 text-ink-900/[0.72]">
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="shell section-space">
        <motion.div
          className="panel overflow-hidden px-6 py-8 md:px-9 md:py-10"
          {...getRevealProps(reducedMotion, 0.06)}
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="max-w-xl">
              <span className="eyebrow">Os três pilares</span>
              <h2 className="display-font mt-5 text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[1.04] text-ink-950">
                Resultado, segurança e conforto precisam aparecer juntos.
              </h2>
              <p className="body-copy mt-5">
                Crescimento sem segurança gera desconforto. Segurança sem
                resultado trava a agenda. E resultado sem conforto vira uma
                operação pesada demais. A página foi construída para equilibrar
                os três.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {PILLAR_CARDS.map((card, index) => {
                const Icon = card.icon;

                return (
                  <motion.article
                    key={card.title}
                    className={`${styles.pillarCard} rounded-[1.7rem] border border-ink-950/[0.08] bg-cream-50 p-5`}
                    whileHover={hoverLift}
                    {...getRevealProps(reducedMotion, 0.14 + index * 0.08)}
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
                    <p className="mt-4 text-sm leading-7 text-ink-900/70">
                      {card.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="shell pb-8 md:pb-14">
        <motion.div
          className="max-w-3xl"
          {...getRevealProps(reducedMotion, 0.04)}
        >
          <span className="eyebrow">Caminho de implementação</span>
          <h2 className="display-font mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.04] text-ink-950">
            Uma jornada que organiza mensagem, página e rotina de contato.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.title}
                className={`${styles.processCard} panel p-6`}
                whileHover={hoverLift}
                {...getRevealProps(reducedMotion, 0.1 + index * 0.08)}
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
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="ofertas" className="shell section-space">
        <motion.div
          className="max-w-3xl"
          {...getRevealProps(reducedMotion, 0.04)}
        >
          <span className="eyebrow">Estrutura comercial</span>
          <h2 className="display-font mt-5 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.04] text-ink-950">
            Frentes que você pode transformar nas suas ofertas com clareza.
          </h2>
          <p className="body-copy mt-5 max-w-2xl">
            Como você ainda vai expor suas ofertas, deixei a arquitetura pronta
            em três frentes de alto valor. Cada uma responde a um ponto
            decisivo da conversão: aquisição, ética e organização da agenda.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {OFFER_CARDS.map((offer, index) => {
            const Icon = offer.icon;

            return (
              <motion.article
                key={offer.title}
                className={`${styles.offerCard} panel flex h-full flex-col p-6`}
                whileHover={hoverLift}
                {...getRevealProps(reducedMotion, 0.1 + index * 0.08)}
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
                    href={context.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-ink-950"
                  >
                    Personalizar essa frente
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="shell pb-10 md:pb-16">
        <motion.div
          className="panel px-6 py-8 md:px-9 md:py-10"
          {...getRevealProps(reducedMotion, 0.06)}
        >
          <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="max-w-xl">
              <span className="eyebrow">FAQ estratégico</span>
              <h2 className="display-font mt-5 text-[clamp(2.1rem,4.4vw,3.7rem)] leading-[1.06] text-ink-950">
                Objeções comuns antes de clicar no WhatsApp.
              </h2>
              <p className="body-copy mt-5">
                A melhor conversão não nasce só de design bonito. Ela acontece
                quando a página reduz insegurança, esclarece a proposta e faz a
                próxima ação parecer natural.
              </p>
            </div>

            <div className="space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <motion.details
                  key={item.question}
                  className={styles.faqItem}
                  {...getRevealProps(reducedMotion, 0.1 + index * 0.06)}
                >
                  <summary>
                    <span>{item.question}</span>
                    <span className={styles.faqMarker}>+</span>
                  </summary>
                  <p>{item.answer}</p>
                </motion.details>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="whatsapp" className="shell pb-24 md:pb-16">
        <motion.div
          className={styles.ctaPanel}
          {...getRevealProps(reducedMotion, 0.08)}
        >
          <div className="max-w-3xl">
            <span className="eyebrow border-white/[0.14] bg-white/10 text-white/[0.78]">
              CTA final
            </span>
            <h2 className="display-font mt-6 text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.98] text-white">
              Você não precisa escolher entre agenda vazia e marketing
              desconfortável.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/[0.76] md:text-lg">
              A estrutura certa traz previsibilidade, respeita sua ética e
              deixa o próximo passo simples: abrir uma conversa bem conduzida
              no WhatsApp.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center">
            <a
              href={context.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-950 transition-all duration-300 hover:-translate-y-0.5"
            >
              Chamar no WhatsApp agora
              <MessageCircleMore className="size-4" />
            </a>

            <div className="rounded-full border border-white/[0.12] bg-white/[0.08] px-5 py-3 text-sm font-medium text-white/[0.76]">
              Número direto: {context.whatsappNumber}
            </div>
          </div>
        </motion.div>
      </section>

      <motion.div
        className="fixed inset-x-4 bottom-4 z-50 md:hidden"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reducedMotion ? 0 : 0.35, duration: 0.55 }}
      >
        <a
          href={context.whatsappHref}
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
      </motion.div>
    </main>
  );
}
