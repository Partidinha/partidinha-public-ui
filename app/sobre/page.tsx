import type { Metadata } from "next";
import { AboutPageContent } from "@/components/sections/about-page-content";
import {
  SITE_NAME,
  buildOrganizationJsonLd,
  resolveLang,
} from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";

type PageProps = {
  searchParams?: Promise<{ lang?: string | string[] }>;
};

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = searchParams ? await searchParams : undefined;
  const lang = resolveLang(params?.lang);
  const dict = getDictionary(lang);

  return {
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    alternates: {
      canonical: lang === "en" ? "/sobre?lang=en" : "/sobre",
      languages: {
        "pt-BR": "/sobre",
        en: "/sobre?lang=en",
      },
    },
    openGraph: {
      type: "website",
      locale: dict.ogLocale,
      siteName: SITE_NAME,
      url: lang === "en" ? "/sobre?lang=en" : "/sobre",
      title: `${dict.meta.aboutTitle} | ${SITE_NAME}`,
      description: dict.meta.aboutDescription,
    },
  };
}

export default async function SobrePage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : undefined;
  const lang = resolveLang(params?.lang);
  const jsonLd = buildOrganizationJsonLd(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageContent lang={lang} />
    </>
  );
}
