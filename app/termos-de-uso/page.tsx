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
    title: dict.meta.termsTitle,
    description: dict.meta.termsDescription,
    alternates: {
      canonical: lang === "en" ? "/termos-de-uso?lang=en" : "/termos-de-uso",
      languages: {
        "pt-BR": "/termos-de-uso",
        en: "/termos-de-uso?lang=en",
      },
    },
    openGraph: {
      type: "website",
      locale: dict.ogLocale,
      siteName: SITE_NAME,
      url: lang === "en" ? "/termos-de-uso?lang=en" : "/termos-de-uso",
      title: `${dict.meta.termsTitle} | ${SITE_NAME}`,
      description: dict.meta.termsDescription,
    },
  };
}

export default async function TermosDeUsoPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : undefined;
  const lang = resolveLang(params?.lang);
  const terms = getDictionary(lang).legal.terms;

  return (
    <LegalPage
      title={terms.title}
      updatedAt={terms.updatedAt}
      updatedAtIso="2026-12-18"
      legalNotice={terms.legalNotice || undefined}
      lang={lang}
      currentPath="/termos-de-uso"
    >
      <p>{linkifyText(terms.intro)}</p>

      {terms.sections.map((sec, idx) => (
        <React.Fragment key={idx}>
          <h2>{sec.heading}</h2>
          {"paragraphs" in sec &&
            sec.paragraphs?.map((p, pIdx) => (
              <p key={pIdx}>{linkifyText(p)}</p>
            ))}
          {"bullets" in sec && sec.bullets ? (
            <ul>
              {sec.bullets.map((b, bIdx) => (
                <li key={bIdx}>{b}</li>
              ))}
            </ul>
          ) : null}
        </React.Fragment>
      ))}
    </LegalPage>
  );
}
