export type LandingRouteParams = {
  niche: string;
  offer: string;
  traffic: string;
};

type NicheTheme = {
  background: string;
  foreground: string;
  surface: string;
  surfaceStrong: string;
  border: string;
  borderStrong: string;
  muted: string;
  accent: string;
  accentStrong: string;
  moss: string;
  heroBackground: string;
  heroGlow: string;
  heroCard: string;
};

type NicheDesign = {
  label: string;
  atmosphere: string;
  sceneTitle: string;
  sceneDescription: string;
  visualWords: string[];
  proofArtifacts: string[];
};

type Niche = {
  slug: string;
  label: string;
  audience: string;
  primaryGoal: string;
  primaryPain: string;
  secondaryPain: string;
  trustSignal: string;
  successSignal: string;
  theme: NicheTheme;
  design: NicheDesign;
};

type OfferDesign = {
  mode: "diagnostic" | "demo" | "sprint";
  label: string;
  showcaseTitle: string;
  showcaseDescription: string;
  checkpoints: string[];
  cadence: string[];
};

type Offer = {
  slug: string;
  label: string;
  format: string;
  promise: string;
  delivery: string;
  callToAction: string;
  timeline: string;
  deliverables: string[];
  design: OfferDesign;
};

type TrafficContext = {
  slug: string;
  label: string;
  entryMoment: string;
  hook: string;
  objection: string;
  proofStyle: string;
  ctaTone: string;
  experimentFocus: string;
  signal: string;
};

type CardContent = {
  eyebrow: string;
  title: string;
  description: string;
};

type FlowStep = {
  step: string;
  title: string;
  description: string;
};

type Experiment = {
  title: string;
  description: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type SignatureScene = {
  label: string;
  title: string;
  description: string;
  visualWords: string[];
  proofArtifacts: string[];
};

type OfferShowcase = {
  mode: OfferDesign["mode"];
  label: string;
  title: string;
  description: string;
  checkpoints: string[];
  cadence: string[];
};

export type LandingVariant = {
  route: string;
  niche: Niche;
  offer: Offer;
  traffic: TrafficContext;
  theme: NicheTheme;
  eyebrow: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  metrics: Array<{ value: string; label: string }>;
  moduleCards: CardContent[];
  messageBlocks: CardContent[];
  flowSteps: FlowStep[];
  experiments: Experiment[];
  proofPoints: string[];
  faq: FaqItem[];
  signatureScene: SignatureScene;
  offerShowcase: OfferShowcase;
};

export const niches: Niche[] = [
  {
    slug: "clinicas-esteticas",
    label: "Clínicas estéticas",
    audience: "gestoras e proprietárias de clínicas",
    primaryGoal: "mais avaliações agendadas",
    primaryPain: "agenda ociosa entre procedimentos premium",
    secondaryPain: "leads curiosos demais e decididos de menos",
    trustSignal: "antes e depois com recorte local e autoridade clínica",
    successSignal: "agenda previsível",
    theme: {
      background: "#fbf1ee",
      foreground: "#25181b",
      surface: "rgba(255, 248, 246, 0.82)",
      surfaceStrong: "rgba(255, 252, 250, 0.94)",
      border: "rgba(115, 60, 73, 0.16)",
      borderStrong: "rgba(115, 60, 73, 0.26)",
      muted: "#74565d",
      accent: "#d16a74",
      accentStrong: "#ab4057",
      moss: "#5e8f7f",
      heroBackground:
        "linear-gradient(145deg, rgba(68, 18, 39, 0.96), rgba(177, 84, 96, 0.82))",
      heroGlow: "rgba(255, 194, 206, 0.34)",
      heroCard: "rgba(255, 242, 244, 0.16)",
    },
    design: {
      label: "Estúdio clínico",
      atmosphere: "luxo íntimo, cuidado visível e confiança médica",
      sceneTitle: "A página precisa parecer uma extensão da experiência premium.",
      sceneDescription:
        "O design para este nicho prioriza superfícies suaves, contraste de prova e sensação de procedimento bem conduzido. Nada de cara genérica de lead form barato.",
      visualWords: [
        "pele real",
        "procedimento premium",
        "recorte local",
        "autoridade clínica",
      ],
      proofArtifacts: [
        "Antes e depois com contexto de caso.",
        "Protocolo assinado por especialista.",
        "Agenda premium sem horários vazios.",
      ],
    },
  },
  {
    slug: "infoprodutos-b2c",
    label: "Infoprodutos B2C",
    audience: "especialistas, creators e times de lançamento",
    primaryGoal: "mais aplicações e vendas qualificadas",
    primaryPain: "tráfego chegando sem leitura real da oferta",
    secondaryPain: "objeção de preço antes do valor ficar claro",
    trustSignal: "prova de transformação com recorte de perfil e contexto",
    successSignal: "ticket defendido",
    theme: {
      background: "#fff3e6",
      foreground: "#241711",
      surface: "rgba(255, 249, 239, 0.84)",
      surfaceStrong: "rgba(255, 252, 247, 0.94)",
      border: "rgba(129, 65, 25, 0.16)",
      borderStrong: "rgba(129, 65, 25, 0.26)",
      muted: "#7a5a45",
      accent: "#f17a2a",
      accentStrong: "#c45b12",
      moss: "#944d27",
      heroBackground:
        "linear-gradient(145deg, rgba(45, 18, 6, 0.98), rgba(193, 84, 12, 0.88))",
      heroGlow: "rgba(255, 191, 131, 0.32)",
      heroCard: "rgba(255, 244, 229, 0.14)",
    },
    design: {
      label: "Sala de lançamento",
      atmosphere: "energia editorial, creator-led e promessa em primeiro plano",
      sceneTitle: "A composição precisa vender momentum, não burocracia.",
      sceneDescription:
        "Este nicho pede blocos com mais contraste, headlines mais agressivas e prova de transformação bem embalada. A landing precisa soar como campanha forte, não como material institucional.",
      visualWords: [
        "headline forte",
        "prova de transformação",
        "energia de lançamento",
        "decisão rápida",
      ],
      proofArtifacts: [
        "Recortes de turma ou cohort com perfil visível.",
        "Frames de criativo e promessa defendida.",
        "Aplicação conectada à próxima etapa do funil.",
      ],
    },
  },
  {
    slug: "software-b2b",
    label: "Software B2B",
    audience: "times comerciais e de growth",
    primaryGoal: "mais demos com fit real",
    primaryPain: "pipeline cheio de curiosidade e vazio de aderência",
    secondaryPain: "ciclo de venda alongado por narrativa genérica",
    trustSignal: "ROI, processo e casos próximos do ICP",
    successSignal: "pipeline limpo",
    theme: {
      background: "#ebf3f7",
      foreground: "#10202b",
      surface: "rgba(244, 251, 255, 0.82)",
      surfaceStrong: "rgba(249, 253, 255, 0.94)",
      border: "rgba(23, 78, 112, 0.16)",
      borderStrong: "rgba(23, 78, 112, 0.28)",
      muted: "#557284",
      accent: "#2d8cc7",
      accentStrong: "#15689c",
      moss: "#1c8d74",
      heroBackground:
        "linear-gradient(145deg, rgba(10, 26, 38, 0.98), rgba(22, 90, 131, 0.86))",
      heroGlow: "rgba(114, 198, 255, 0.28)",
      heroCard: "rgba(230, 244, 252, 0.12)",
    },
    design: {
      label: "Sala operacional",
      atmosphere: "clareza sistêmica, interface de decisão e confiança analítica",
      sceneTitle: "O design precisa transmitir controle, aderência e leitura de processo.",
      sceneDescription:
        "Para software B2B, a página funciona melhor quando parece ferramenta e processo ao mesmo tempo. Menos apelo ornamental; mais estrutura, hierarquia e confiança operacional.",
      visualWords: [
        "pipeline claro",
        "ROI tangível",
        "fit com ICP",
        "processo previsível",
      ],
      proofArtifacts: [
        "Recorte de caso com antes e depois do pipeline.",
        "Mapa de processo e ganho operacional.",
        "Sinais de aderência do ICP logo cedo.",
      ],
    },
  },
];

export const offers: Offer[] = [
  {
    slug: "diagnostico-express",
    label: "Diagnóstico Express",
    format: "diagnóstico guiado de 20 minutos",
    promise: "um plano claro já na primeira conversa",
    delivery: "clareza imediata sobre o próximo passo",
    callToAction: "Quero ver o diagnóstico",
    timeline: "20 min",
    deliverables: [
      "Leitura rápida do cenário atual",
      "Mapa de gargalos que travam a conversão",
      "Plano de ação com prioridade imediata",
    ],
    design: {
      mode: "diagnostic",
      label: "Painel de leitura imediata",
      showcaseTitle: "A oferta precisa parecer uma leitura especializada, não um formulário disfarçado.",
      showcaseDescription:
        "O layout desta oferta deve colocar a sensação de clareza na frente: sinais, risco principal e uma recomendação legível já na dobra.",
      checkpoints: [
        "Ler o clique antes de vender a solução.",
        "Nomear o risco dominante sem rodeio.",
        "Fechar com um próximo passo de baixa fricção.",
      ],
      cadence: ["Sinal", "Leitura", "Recomendação"],
    },
  },
  {
    slug: "demo-consultiva",
    label: "Demo Consultiva",
    format: "demonstração conectada ao cenário do lead",
    promise: "uma demonstração aplicada ao contexto de compra",
    delivery: "entendimento claro de encaixe e ROI",
    callToAction: "Agendar demo consultiva",
    timeline: "1 call",
    deliverables: [
      "Roteiro de demo com linguagem do segmento",
      "Simulação com objeções reais do funil",
      "Próximos passos comerciais sem fricção",
    ],
    design: {
      mode: "demo",
      label: "Sala de demonstração guiada",
      showcaseTitle: "A oferta precisa mostrar cenário, objeção e encaixe no mesmo quadro.",
      showcaseDescription:
        "Aqui o design funciona melhor quando lembra uma conversa aplicada: narrativa de contexto de um lado, módulos de demo e ROI do outro.",
      checkpoints: [
        "Abrir pelo cenário do lead, não pelo produto.",
        "Demonstrar encaixe com prova de processo.",
        "Encerrar com decisão comercial mais simples.",
      ],
      cadence: ["Cenário", "Demonstração", "ROI"],
    },
  },
  {
    slug: "sprint-de-implantacao",
    label: "Sprint de Implantação",
    format: "pacote curto de ativação e ramp-up",
    promise: "entrada em operação com risco reduzido",
    delivery: "adoção rápida com menos dependência interna",
    callToAction: "Montar meu sprint",
    timeline: "14 dias",
    deliverables: [
      "Kickoff com escopo enxuto e mensurável",
      "Implementação orientada a ganho visível",
      "Checklist de ativação para reduzir abandono",
    ],
    design: {
      mode: "sprint",
      label: "Roadmap de ativação",
      showcaseTitle: "A oferta precisa soar como plano executável, com marcos claros.",
      showcaseDescription:
        "O design desta oferta deve materializar avanço: fases, checkpoints e sensação de implantação já organizada na primeira leitura.",
      checkpoints: [
        "Mostrar marcos de execução com pouco atrito.",
        "Amarrar entrega rápida a ganho visível.",
        "Transformar implementação em decisão previsível.",
      ],
      cadence: ["Kickoff", "Ativação", "Ramp-up"],
    },
  },
];

export const trafficContexts: TrafficContext[] = [
  {
    slug: "busca-intencao",
    label: "Busca de alta intenção",
    entryMoment: "pessoas que já estão procurando uma solução",
    hook: "remover fricção e ir direto ao valor",
    objection: "medo de perder tempo com algo genérico",
    proofStyle: "prova objetiva com recorte específico",
    ctaTone: "direto",
    experimentFocus: "headline, CTA e expectativa de resposta",
    signal: "intenção declarada",
  },
  {
    slug: "remarketing-com-prova",
    label: "Remarketing com prova",
    entryMoment: "leads que já viram sinais de valor, mas não avançaram",
    hook: "reativar contexto e elevar confiança rápido",
    objection: "ceticismo sobre entrega real e consistência",
    proofStyle: "casos, bastidores e prova de processo",
    ctaTone: "de baixo atrito",
    experimentFocus: "ordem da prova, profundidade do caso e retorno da oferta",
    signal: "recall e consideração",
  },
  {
    slug: "social-de-interrupcao",
    label: "Social de interrupção",
    entryMoment: "tráfego frio que ainda não nomeou o problema direito",
    hook: "educar em poucos segundos e filtrar curiosos",
    objection: "não entender por que agir agora",
    proofStyle: "quebra de padrão, contexto e microdiagnóstico",
    ctaTone: "curioso",
    experimentFocus: "ângulo da dobra, microcompromisso e qualificação",
    signal: "descoberta e filtragem",
  },
];

const featuredVariantKeys = new Set([
  "clinicas-esteticas/diagnostico-express/busca-intencao",
  "clinicas-esteticas/demo-consultiva/remarketing-com-prova",
  "infoprodutos-b2c/diagnostico-express/social-de-interrupcao",
  "infoprodutos-b2c/sprint-de-implantacao/remarketing-com-prova",
  "software-b2b/demo-consultiva/busca-intencao",
  "software-b2b/sprint-de-implantacao/social-de-interrupcao",
]);

export const totalVariantCount =
  niches.length * offers.length * trafficContexts.length;

function buildLandingVariant(
  niche: Niche,
  offer: Offer,
  traffic: TrafficContext
): LandingVariant {
  const route = `/lp/${niche.slug}/${offer.slug}/${traffic.slug}`;

  return {
    route,
    niche,
    offer,
    traffic,
    theme: niche.theme,
    eyebrow: `${niche.label} / ${offer.label} / ${traffic.label}`,
    title: `${offer.promise} para ${niche.primaryGoal} quando o clique chega por ${traffic.label.toLowerCase()}.`,
    description: `Esta variação assume ${traffic.entryMoment.toLowerCase()}, responde à objeção de ${traffic.objection.toLowerCase()} e empacota a oferta como ${offer.format.toLowerCase()} sem diluir o contexto do nicho.`,
    seoTitle: `${offer.label} para ${niche.label} em ${traffic.label}`,
    seoDescription: `Landing page modular para ${niche.label.toLowerCase()}, com oferta de ${offer.label.toLowerCase()} e contexto de ${traffic.label.toLowerCase()}, pronta para testar conversão com hipótese isolada.`,
    metrics: [
      {
        value: niche.successSignal,
        label: "resultado que a página precisa puxar",
      },
      {
        value: offer.timeline,
        label: "janela prometida para o próximo passo",
      },
      {
        value: traffic.signal,
        label: "contexto do clique que define a copy",
      },
    ],
    moduleCards: [
      {
        eyebrow: "Nicho",
        title: niche.label,
        description: `A narrativa parte de ${niche.primaryPain} e filtra ${niche.secondaryPain}. A prova precisa soar como ${niche.trustSignal}.`,
      },
      {
        eyebrow: "Oferta",
        title: offer.label,
        description: `Aqui a proposta entra como ${offer.format}, prometendo ${offer.promise} e conduzindo para ${offer.callToAction.toLowerCase()}.`,
      },
      {
        eyebrow: "Tráfego",
        title: traffic.label,
        description: `Quem chega está em ${traffic.entryMoment}. Por isso a dobra precisa ${traffic.hook} antes de pedir qualquer ação.`,
      },
    ],
    messageBlocks: [
      {
        eyebrow: "Dobra",
        title: "Mensagem dominante",
        description: `Abrir com ${traffic.hook}, aterrissando em ${niche.primaryGoal} sem prometer algo amplo demais.`,
      },
      {
        eyebrow: "Prova",
        title: "Prova que entra primeiro",
        description: `Usar ${traffic.proofStyle.toLowerCase()} apoiado por ${niche.trustSignal.toLowerCase()} para diminuir a objeção principal.`,
      },
      {
        eyebrow: "CTA",
        title: "Próximo passo",
        description: `O convite precisa soar ${traffic.ctaTone} e vender ${offer.delivery.toLowerCase()} com baixa ambiguidade.`,
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Capturar o clique certo",
        description: `A página encaixa o visitante em segundos usando ${traffic.hook} e deixando claro para quem ela não é.`,
      },
      {
        step: "02",
        title: "Nomear a dor do nicho",
        description: `A copy aprofunda ${niche.primaryPain} e mostra por que ${niche.secondaryPain} destrói a conversão.`,
      },
      {
        step: "03",
        title: "Entregar prova contextual",
        description: `A credibilidade entra via ${traffic.proofStyle.toLowerCase()} com foco em ${niche.trustSignal.toLowerCase()}.`,
      },
      {
        step: "04",
        title: "Converter sem ruído",
        description: `O fechamento chama para ${offer.callToAction.toLowerCase()} e promete ${offer.delivery.toLowerCase()}.`,
      },
    ],
    experiments: [
      {
        title: "Promessa vs. contexto",
        description: `Testar a promessa central de ${offer.promise.toLowerCase()} contra uma headline mais ancorada em ${traffic.hook.toLowerCase()}.`,
      },
      {
        title: "Ordem da prova",
        description: `Alternar ${traffic.proofStyle.toLowerCase()} com ${niche.trustSignal.toLowerCase()} para descobrir qual encurta melhor a objeção dominante.`,
      },
      {
        title: "Próximo passo",
        description: `Trocar "${offer.callToAction}" por uma CTA mais orientada a ${niche.primaryGoal.toLowerCase()}, preservando o tom ${traffic.ctaTone}.`,
      },
    ],
    proofPoints: [
      `Dor dominante: ${niche.primaryPain}.`,
      `Filtro principal: ${niche.secondaryPain}.`,
      `Objeção que a página precisa resolver: ${traffic.objection}.`,
      `Entrega prometida após a conversão: ${offer.delivery}.`,
    ],
    faq: [
      {
        question: "Por que esta variação existe separada das outras?",
        answer: `Porque ${traffic.entryMoment.toLowerCase()} exige uma abertura, uma prova e um CTA diferentes. Misturar contextos dilui a hipótese e piora a leitura do teste.`,
      },
      {
        question: "O que continua igual em qualquer página desse sistema?",
        answer: `A espinha dorsal da oferta continua a mesma: ${offer.format}, ${offer.promise.toLowerCase()} e entrega de ${offer.delivery.toLowerCase()}. O que muda é como isso é apresentado para cada entrada.`,
      },
      {
        question: "Onde o design precisa ser mais específico aqui?",
        answer: `Na combinação entre ${niche.design.label.toLowerCase()} e ${offer.design.label.toLowerCase()}. É isso que faz a página parecer feita para o contexto, e não só traduzida por copy.`,
      },
    ],
    signatureScene: {
      label: niche.design.label,
      title: niche.design.sceneTitle,
      description: niche.design.sceneDescription,
      visualWords: niche.design.visualWords,
      proofArtifacts: niche.design.proofArtifacts,
    },
    offerShowcase: {
      mode: offer.design.mode,
      label: offer.design.label,
      title: offer.design.showcaseTitle,
      description: offer.design.showcaseDescription,
      checkpoints: offer.design.checkpoints,
      cadence: offer.design.cadence,
    },
  };
}

export function getAllLandingVariants(): LandingVariant[] {
  return niches.flatMap((niche) =>
    offers.flatMap((offer) =>
      trafficContexts.map((traffic) => buildLandingVariant(niche, offer, traffic))
    )
  );
}

export function getFeaturedLandingVariants(): LandingVariant[] {
  return getAllLandingVariants().filter((variant) =>
    featuredVariantKeys.has(
      `${variant.niche.slug}/${variant.offer.slug}/${variant.traffic.slug}`
    )
  );
}

export function getLandingVariant(
  params: LandingRouteParams
): LandingVariant | null {
  const niche = niches.find((item) => item.slug === params.niche);
  const offer = offers.find((item) => item.slug === params.offer);
  const traffic = trafficContexts.find((item) => item.slug === params.traffic);

  if (!niche || !offer || !traffic) {
    return null;
  }

  return buildLandingVariant(niche, offer, traffic);
}

export function getAllLandingParams(): LandingRouteParams[] {
  return getAllLandingVariants().map((variant) => ({
    niche: variant.niche.slug,
    offer: variant.offer.slug,
    traffic: variant.traffic.slug,
  }));
}

export function getSiblingLandingVariants(
  current: LandingVariant,
  limit = 3
): LandingVariant[] {
  return getAllLandingVariants()
    .filter((variant) => variant.route !== current.route)
    .sort((left, right) => {
      const leftScore =
        Number(left.niche.slug === current.niche.slug) * 4 +
        Number(left.offer.slug === current.offer.slug) * 2 +
        Number(left.traffic.slug === current.traffic.slug);
      const rightScore =
        Number(right.niche.slug === current.niche.slug) * 4 +
        Number(right.offer.slug === current.offer.slug) * 2 +
        Number(right.traffic.slug === current.traffic.slug);

      return rightScore - leftScore;
    })
    .slice(0, limit);
}
