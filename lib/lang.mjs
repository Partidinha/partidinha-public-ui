export const SITE_URL = "https://partidinha.com";
export const SITE_NAME = "Partidinha";
export const COMPANY_LEGAL_NAME = "PARTIDINHA INOVA SIMPLES (I.S.)";
export const COMPANY_CNPJ = "70.510.144/0001-73";
export const COMPANY_INSTAGRAM_URL = "https://www.instagram.com/partidinhaapp";
export const COMPANY_INSTAGRAM_HANDLE = "@partidinhaapp";
export const COMPANY_EMAIL = "contato@partidinha.com";
export const COMPANY_LOCATION_PT = "Palmas, TO — Brasil";
export const COMPANY_LOCATION_EN = "Palmas, TO — Brazil";
export const WEB_APP_URL = "https://app.partidinha.com/";
export const BOT_START_PATH = "/bot-start";

export const FOUNDERS_METADATA = [
  {
    id: "kennedy",
    name: "Kennedy Santos",
    shortName: "Kennedy Santos",
    linkedin: "https://www.linkedin.com/in/qnedy",
    jobTitlePt: "Co-founder · App, UX e Growth",
    jobTitleEn: "Co-founder · App, UX & Growth",
  },
  {
    id: "kavalerski",
    name: "Alexandre Kavalerski",
    shortName: "Alexandre Kavalerski",
    linkedin: "https://www.linkedin.com/in/alexandrekavalerski",
    jobTitlePt: "Founder · Produto e Estratégia",
    jobTitleEn: "Founder · Product & Strategy",
  },
  {
    id: "moraes",
    name: "Alexandre Moraes",
    shortName: "Alexandre Moraes",
    linkedin: "https://www.linkedin.com/in/alexandremt",
    jobTitlePt: "Co-founder · Plataforma e Infra",
    jobTitleEn: "Co-founder · Platform & Infrastructure",
  },
];

export function resolveLang(raw) {
  const first = Array.isArray(raw) ? raw[0] : raw;
  if (typeof first !== "string") return "pt";
  const normalized = first.trim().toLowerCase();
  if (normalized === "en" || normalized.startsWith("en-")) {
    return "en";
  }
  return "pt";
}

export function withLang(href, lang, explicitPt = false) {
  if (!href || typeof href !== "string") return href;

  if (
    href.startsWith("#") ||
    /^(https?:|mailto:|tel:|javascript:)/i.test(href)
  ) {
    return href;
  }

  const hashIndex = href.indexOf("#");
  const basePart = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hashPart = hashIndex >= 0 ? href.slice(hashIndex) : "";

  const queryIndex = basePart.indexOf("?");
  const pathname =
    queryIndex >= 0 ? basePart.slice(0, queryIndex) || "/" : basePart || "/";
  const rawQuery = queryIndex >= 0 ? basePart.slice(queryIndex + 1) : "";

  const params = new URLSearchParams(rawQuery);
  if (lang === "en") {
    params.set("lang", "en");
  } else if (explicitPt) {
    params.set("lang", "pt");
  } else {
    params.delete("lang");
  }

  const qs = params.toString();
  return `${pathname}${qs ? `?${qs}` : ""}${hashPart}`;
}

export function buildOrganizationJsonLd(lang = "pt") {
  const isEn = lang === "en";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: COMPANY_LEGAL_NAME,
        taxID: COMPANY_CNPJ,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "CNPJ",
          value: COMPANY_CNPJ,
        },
        url: SITE_URL,
        email: COMPANY_EMAIL,
        description: isEn
          ? "Brazilian Sports Tech startup building the social network for weekend athletes with an AI WhatsApp bot and mobile app — participant in Brazil's Centelha 3 Tocantins innovation program."
          : "O Partidinha é uma startup brasileira de Sports Tech que constrói a rede social dos atletas de final de semana com bot com IA no WhatsApp e app mobile — participante do programa de inovação Centelha 3 Tocantins.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Palmas",
          addressRegion: "TO",
          addressCountry: "BR",
        },
        sameAs: [
          COMPANY_INSTAGRAM_URL,
          ...FOUNDERS_METADATA.map((f) => f.linkedin),
        ],
        founder: FOUNDERS_METADATA.map((f) => ({
          "@type": "Person",
          name: f.name,
          jobTitle: isEn ? f.jobTitleEn : f.jobTitlePt,
          sameAs: [f.linkedin],
        })),
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: SITE_NAME,
        url: WEB_APP_URL,
        applicationCategory: "SportsApplication",
        applicationSubCategory: "SaaS",
        operatingSystem: "Android, iOS, WhatsApp",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        description: isEn
          ? "Sports Tech SaaS platform combining a conversational AI WhatsApp Bot and a Mobile App to automate attendance lists, payment tracking, team draws, and rankings."
          : "Plataforma SaaS de Sports Tech que integra Bot com IA no WhatsApp e App Mobile para automatizar lista de presença, cobranças, sorteio de times e rankings.",
        offers: [
          {
            "@type": "Offer",
            name: isEn ? "Single Match" : "Avulso por jogo",
            price: "14.90",
            priceCurrency: "BRL",
          },
          {
            "@type": "Offer",
            name: isEn ? "Monthly Group Subscription" : "Assinatura mensal",
            price: "39.90",
            priceCurrency: "BRL",
          },
        ],
      },
    ],
  };
}
