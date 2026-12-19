export type Lang = "pt" | "en";

export interface FounderMetadata {
  id: "kennedy" | "kavalerski" | "moraes";
  name: string;
  shortName: string;
  linkedin: string;
  jobTitlePt: string;
  jobTitleEn: string;
}

export {
  SITE_URL,
  SITE_NAME,
  COMPANY_LEGAL_NAME,
  COMPANY_CNPJ,
  COMPANY_INSTAGRAM_URL,
  COMPANY_INSTAGRAM_HANDLE,
  COMPANY_EMAIL,
  COMPANY_LOCATION_PT,
  COMPANY_LOCATION_EN,
  WEB_APP_URL,
  BOT_START_PATH,
  FOUNDERS_METADATA,
} from "./lang.mjs";

import {
  resolveLang as resolveLangJs,
  withLang as withLangJs,
  buildOrganizationJsonLd as buildOrganizationJsonLdJs,
} from "./lang.mjs";

export function resolveLang(
  raw?: string | string[] | null
): Lang {
  return resolveLangJs(raw) as Lang;
}

export function withLang(
  href: string,
  lang: Lang,
  explicitPt = false
): string {
  return withLangJs(href, lang, explicitPt);
}

export function buildOrganizationJsonLd(
  lang: Lang = "pt"
): Record<string, unknown> {
  return buildOrganizationJsonLdJs(lang) as Record<string, unknown>;
}
