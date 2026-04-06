export type LandingRouteParams = {
  niche: string;
  offer: string;
  traffic: string;
};

export type PsychologistsLandingContext = {
  nicheLabel: string;
  offerLabel: string;
  trafficLabel: string;
  whatsappHref: string;
  whatsappNumber: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

const BRAZIL_COUNTRY_CODE = "55";
const WHATSAPP_LOCAL_NUMBER = "75983675164";

const DEFAULT_ROUTE_PARAMS: LandingRouteParams = {
  niche: "psicologas",
  offer: "mais-pacientes-e-agenda-organizada",
  traffic: "instagram-e-google",
};

const segmentDictionary = new Map<string, string>([
  ["ads", "Ads"],
  ["crm", "CRM"],
  ["cta", "CTA"],
  ["google", "Google"],
  ["instagram", "Instagram"],
  ["lp", "LP"],
  ["meta", "Meta"],
  ["seo", "SEO"],
  ["trafego", "Tráfego"],
  ["whatsapp", "WhatsApp"],
]);

function formatSegment(segment: string) {
  return decodeURIComponent(segment)
    .split("-")
    .filter(Boolean)
    .map((part) => {
      const normalized = part.toLowerCase();
      const dictionaryValue = segmentDictionary.get(normalized);

      if (dictionaryValue) {
        return dictionaryValue;
      }

      return normalized.charAt(0).toUpperCase() + normalized.slice(1);
    })
    .join(" ");
}

function buildWhatsAppHref(message: string) {
  return `https://wa.me/${BRAZIL_COUNTRY_CODE}${WHATSAPP_LOCAL_NUMBER}?text=${encodeURIComponent(
    message,
  )}`;
}

export function buildLandingContext(
  rawParams: Partial<LandingRouteParams> = {},
): PsychologistsLandingContext {
  const params = { ...DEFAULT_ROUTE_PARAMS, ...rawParams };
  const nicheLabel = formatSegment(params.niche);
  const offerLabel = formatSegment(params.offer);
  const trafficLabel = formatSegment(params.traffic);
  const seoTitle = `${offerLabel} para ${nicheLabel}`;
  const seoDescription = `Landing page para ${nicheLabel.toLowerCase()} que querem ${offerLabel.toLowerCase()} com previsibilidade, agenda organizada e um posicionamento ético.`;
  const whatsappMessage = `Olá! Quero estruturar uma landing para ${nicheLabel.toLowerCase()} com foco em ${offerLabel.toLowerCase()} e aquisição via ${trafficLabel.toLowerCase()}.`;

  return {
    nicheLabel,
    offerLabel,
    trafficLabel,
    whatsappHref: buildWhatsAppHref(whatsappMessage),
    whatsappNumber: "(75) 98367-5164",
    seoTitle,
    seoDescription,
    keywords: [
      nicheLabel,
      offerLabel,
      trafficLabel,
      "psicólogas",
      "mais pacientes",
      "agenda organizada",
      "marketing ético",
      "WhatsApp",
    ],
  };
}
