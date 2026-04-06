import {
  BadgeCheck,
  BrainCircuit,
  CalendarDays,
  CircleGauge,
  HeartHandshake,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
  Target,
  TimerReset,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type CardItem = {
  icon: LucideIcon;
  title: string;
  description: string;
  eyebrow?: string;
};

export type OfferItem = CardItem & {
  points: string[];
  fit: string;
};

export type QualificationColumn = {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
};

export type HeroMetric = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
};

export type DiagnosisLensId = "dor" | "desejo" | "medo";

export type DiagnosisLens = {
  id: DiagnosisLensId;
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  signals: string[];
  response: string[];
  closing: string;
};

export const SECTION_LINKS = [
  { label: "Diagnóstico", href: "#diagnostico" },
  { label: "Pilares", href: "#pilares" },
  { label: "Fluxo", href: "#fluxo" },
  { label: "Oferta", href: "#ofertas" },
  { label: "WhatsApp", href: "#whatsapp" },
] as const;

export const HERO_SIGNALS = [
  "Agenda com altos e baixos",
  "Mensagens sem triagem clara",
  "Medo de parecer apelativa",
  "Desejo de crescer com leveza",
  "Mais pacientes com encaixe melhor",
  "Fluxo de contato mais organizado",
] as const;

export const HERO_HIGHLIGHTS = [
  "Mais decisão com menos ruído",
  "Posicionamento seguro para sustentar",
  "WhatsApp como continuidade, não gargalo",
] as const;

export const HERO_STATUS_ROWS = [
  ["Aquisição", "sem padrão consistente"],
  ["Triagem", "muito dependente do improviso"],
  ["Agenda", "sem leitura clara de estabilidade"],
] as const;

export const HERO_METRICS: HeroMetric[] = [
  {
    icon: TrendingUp,
    eyebrow: "Desejo",
    title: "Mais pacientes com melhor encaixe",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Medo",
    title: "Exposição e ética fora do controle",
  },
] as const;

export const HERO_REQUIREMENTS = [
  "Mostrar valor sem soar apelativa.",
  "Converter melhor sem exigir sobrecarga de conteúdo.",
  "Organizar a decisão antes da conversa no WhatsApp.",
] as const;

export const PILLAR_CARDS: CardItem[] = [
  {
    icon: Target,
    eyebrow: "Resultado",
    title: "Aquisição com direção clara",
    description:
      "Mensagem, oferta e tráfego deixam de competir entre si e começam a apontar para a mesma decisão.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Segurança",
    title: "Posicionamento que preserva sua ética",
    description:
      "A página vende sem parecer agressiva e argumenta sem ultrapassar limites sensíveis da prática clínica.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Conforto",
    title: "Agenda e rotina mais leves",
    description:
      "A conversa chega mais preparada, a triagem fica menos confusa e a operação exige menos improviso.",
  },
];

export const PROCESS_STEPS: CardItem[] = [
  {
    icon: BrainCircuit,
    eyebrow: "01",
    title: "Leitura da dor e do contexto",
    description:
      "Entendemos o que hoje impede a agenda de ganhar constância e o que precisa ser preservado na sua imagem.",
  },
  {
    icon: Sparkles,
    eyebrow: "02",
    title: "Organização da mensagem",
    description:
      "A proposta é estruturada para transmitir clareza, acolhimento e valor sem recorrer a exagero.",
  },
  {
    icon: LayoutDashboard,
    eyebrow: "03",
    title: "Página para decisão",
    description:
      "Cada seção tem função estratégica: reduzir objeção, reforçar confiança e facilitar o próximo passo.",
  },
  {
    icon: TimerReset,
    eyebrow: "04",
    title: "Fluxo de contato mais sustentável",
    description:
      "O WhatsApp passa a trabalhar como continuidade natural da landing, não como um gargalo improvisado.",
  },
];

export const OFFER_CARDS: OfferItem[] = [
  {
    icon: TrendingUp,
    eyebrow: "Frente 01",
    title: "Aquisição previsível",
    description:
      "Estrutura ideal para estabilizar a chegada de novas conversas com melhor intenção de agendamento.",
    fit: "Melhor para profissionais que já comunicam, mas ainda sem constância.",
    points: [
      "Promessa com foco em decisão",
      "Rota de leitura pensada para conversão",
      "Integração natural com tráfego e CTA",
    ],
  },
  {
    icon: ShieldCheck,
    eyebrow: "Frente 02",
    title: "Posicionamento ético",
    description:
      "Refina autoridade, tom e argumentação para crescer sem desconforto na própria comunicação.",
    fit: "Melhor para psicólogas que querem vender sem parecer comerciais demais.",
    points: [
      "Copy acolhedora e responsável",
      "Objeções tratadas sem apelo excessivo",
      "Autoridade com discrição",
    ],
  },
  {
    icon: CalendarDays,
    eyebrow: "Frente 03",
    title: "Agenda organizada",
    description:
      "Ajuda a transformar volume disperso em um fluxo mais claro entre interesse, conversa e encaixe.",
    fit: "Melhor para quem sente a rotina pesada mesmo quando há demanda.",
    points: [
      "Triagem mais legível",
      "Menos ruído no WhatsApp",
      "Mais conforto para sustentar o crescimento",
    ],
  },
];

export const QUALIFICATION_COLUMNS: QualificationColumn[] = [
  {
    eyebrow: "É ideal para",
    title: "Psicólogas que querem crescer com clareza e sustentação",
    description:
      "A página funciona melhor quando existe disposição para organizar oferta, narrativa e próximo passo de forma estratégica.",
    icon: BadgeCheck,
    items: [
      "Busca mais pacientes, mas quer preservar sua identidade profissional.",
      "Sente que a agenda até se move, mas sem constância suficiente.",
      "Quer uma comunicação elegante, objetiva e confortável de sustentar.",
    ],
  },
  {
    eyebrow: "Não é para",
    title: "Quem espera volume sem ajustar mensagem, posicionamento e processo",
    description:
      "A landing acelera decisão, mas não substitui coerência entre oferta, atendimento e rotina de captação.",
    icon: ShieldCheck,
    items: [
      "Quem quer promessas exageradas ou um tom agressivo de venda.",
      "Quem não pretende conduzir a conversa com mais clareza no WhatsApp.",
      "Quem busca apenas estética sem intenção de melhorar conversão de verdade.",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Essa abordagem não deixa a comunicação comercial demais?",
    answer:
      "Não. O objetivo é organizar a decisão, não forçar a decisão. A copy é construída para acolher, informar e convidar com responsabilidade.",
  },
  {
    question: "Como essa landing ajuda a trazer mais pacientes com ética?",
    answer:
      "Ela melhora entendimento, posicionamento e clareza do próximo passo. Isso aumenta a qualidade da conversa sem recorrer a promessas inadequadas.",
  },
  {
    question: "Serve mesmo se minha agenda estiver muito irregular hoje?",
    answer:
      "Sim. A proposta parte exatamente desse cenário: transformar instabilidade em uma estrutura de captação mais acompanhável.",
  },
  {
    question: "Por que o CTA vai direto para o WhatsApp?",
    answer:
      "Porque reduz atrito. Para esse contexto, encurtar a distância entre interesse e conversa costuma gerar mais conforto e mais resposta.",
  },
] as const;

export const DIAGNOSIS_LENSES: DiagnosisLens[] = [
  {
    id: "dor",
    icon: CircleGauge,
    eyebrow: "Dor mapeada",
    title: "Sem previsibilidade, a clínica perde ritmo e confiança.",
    description:
      "Quando a entrada de pacientes depende de esforço solto, a agenda fica irregular e toda decisão de marketing parece um improviso.",
    signals: [
      "A agenda enche e esvazia sem padrão claro.",
      "O WhatsApp recebe contatos, mas sem condução até o agendamento.",
      "A comunicação muda toda semana porque nada parece consistente.",
    ],
    response: [
      "A landing organiza mensagem, oferta e CTA em uma rota única.",
      "Cada bloco responde a uma etapa real da decisão antes da conversa.",
      "O canal deixa de ser só volume e passa a filtrar intenção.",
    ],
    closing:
      "Previsibilidade começa quando a página deixa de informar demais e passa a conduzir melhor.",
  },
  {
    id: "desejo",
    icon: TrendingUp,
    eyebrow: "Desejo real",
    title: "Mais pacientes, mas com encaixe, constância e menos atrito.",
    description:
      "Não é só sobre aumentar mensagens. É sobre fazer chegar gente que reconhece valor, entende sua proposta e entra em conversa com mais clareza.",
    signals: [
      "Você quer crescer sem virar refém de conteúdo exaustivo.",
      "Precisa atrair pacientes que valorizam o processo terapêutico.",
      "Busca uma agenda mais estável sem complexidade operacional desnecessária.",
    ],
    response: [
      "A oferta fica mais legível para quem realmente combina com sua atuação.",
      "A copy reduz ruído e acelera entendimento antes do contato.",
      "O CTA encurta o caminho entre interesse, conversa e agendamento.",
    ],
    closing:
      "A melhor conversão não é barulhenta. Ela parece natural para a profissional e convincente para a pessoa certa.",
  },
  {
    id: "medo",
    icon: ShieldCheck,
    eyebrow: "Barreira sensível",
    title: "Ética e exposição precisam ser protegidas desde o primeiro bloco.",
    description:
      "Muitas psicólogas travam porque associam crescimento a uma presença mais agressiva. A página precisa provar o contrário.",
    signals: [
      "Receio de prometer demais ou simplificar a prática clínica.",
      "Desconforto com um tom comercial que não conversa com sua identidade.",
      "Medo de se expor além do necessário para fazer a agenda girar.",
    ],
    response: [
      "A narrativa valoriza acolhimento, clareza e responsabilidade.",
      "As objeções são tratadas sem apelo sensacionalista.",
      "O posicionamento transmite autoridade sem depender de superexposição.",
    ],
    closing:
      "Segurança não reduz conversão. Segurança aumenta sustentação do crescimento.",
  },
];
