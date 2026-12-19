import type { Metadata } from "next";
import { HomePageClient } from "@/components/home/home-page-client";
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
    title: {
      absolute: dict.meta.homeTitle,
    },
    description: dict.meta.homeDescription,
    alternates: {
      canonical: lang === "en" ? "/?lang=en" : "/",
      languages: {
        "pt-BR": "/",
        en: "/?lang=en",
      },
    },
    openGraph: {
      type: "website",
      locale: dict.ogLocale,
      siteName: SITE_NAME,
      url: lang === "en" ? "/?lang=en" : "/",
      title: dict.meta.homeTitle,
      description: dict.meta.homeDescription,
    },
  };
}

export default async function Home({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : undefined;
  const lang = resolveLang(params?.lang);
  const jsonLd = buildOrganizationJsonLd(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient lang={lang} />
    </>
  );
}
