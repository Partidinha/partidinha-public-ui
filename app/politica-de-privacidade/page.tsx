import React from "react";
import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import {
  COMPANY_EMAIL,
  COMPANY_INSTAGRAM_URL,
  SITE_NAME,
  resolveLang,
} from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";

type PageProps = {
  searchParams?: Promise<{ lang?: string | string[] }>;
};

function linkifyText(text: string): React.ReactNode {
  const tokens = text.split(
    /(https:\/\/www\.instagram\.com\/partidinhaapp|contato@partidinha\.com)/g
  );
  return tokens.map((part, idx) => {
    if (part === COMPANY_EMAIL) {
      return (
        <a key={idx} href={`mailto:${COMPANY_EMAIL}`}>
          {COMPANY_EMAIL}
        </a>
      );
    }
    if (part === COMPANY_INSTAGRAM_URL) {
      return (
        <a
          key={idx}
          href={COMPANY_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {COMPANY_INSTAGRAM_URL}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = searchParams ? await searchParams : undefined;
  const lang = resolveLang(params?.lang);
  const dict = getDictionary(lang);

  return {
    title: dict.meta.privacyTitle,
    description: dict.meta.privacyDescription,
    alternates: {
      canonical:
        lang === "en"
          ? "/politica-de-privacidade?lang=en"
          : "/politica-de-privacidade",
      languages: {
        "pt-BR": "/politica-de-privacidade",
        en: "/politica-de-privacidade?lang=en",
      },
    },
    openGraph: {
      type: "website",
      locale: dict.ogLocale,
      siteName: SITE_NAME,
      url:
        lang === "en"
          ? "/politica-de-privacidade?lang=en"
          : "/politica-de-privacidade",
      title: `${dict.meta.privacyTitle} | ${SITE_NAME}`,
      description: dict.meta.privacyDescription,
    },
  };
}

export default async function PoliticaDePrivacidadePage({
  searchParams,
}: PageProps) {
  const params = searchParams ? await searchParams : undefined;
  const lang = resolveLang(params?.lang);
  const privacy = getDictionary(lang).legal.privacy;

  return (
    <LegalPage
      title={privacy.title}
      updatedAt={privacy.updatedAt}
      updatedAtIso="2026-12-18"
      legalNotice={privacy.legalNotice || undefined}
      lang={lang}
      currentPath="/politica-de-privacidade"
    >
      <p>{linkifyText(privacy.intro)}</p>

      {privacy.sections.map((sec, idx) => (
        <React.Fragment key={idx}>
          <h2>{sec.heading}</h2>
          {"paragraphs" in sec &&
            sec.paragraphs?.map((p, pIdx) => (
              <p key={pIdx}>{linkifyText(p)}</p>
            ))}
          {"subSections" in sec &&
            sec.subSections?.map((sub, sIdx) => (
              <React.Fragment key={sIdx}>
                <h3>{sub.subHeading}</h3>
                <ul>
                  {sub.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              </React.Fragment>
            ))}
          {"bullets" in sec && sec.bullets ? (
            <ul>
              {sec.bullets.map((b, bIdx) => (
                <li key={bIdx}>{b}</li>
              ))}
            </ul>
          ) : null}
          {"closingParagraphs" in sec &&
            sec.closingParagraphs?.map((cp, cpIdx) => (
              <p key={cpIdx}>{linkifyText(cp)}</p>
            ))}
        </React.Fragment>
      ))}
    </LegalPage>
  );
}
